import { describe, expect, it } from 'vitest';
import { deployConfigSchema } from './deploy-config.ts';
import { exampleDeployConfigText, filledExampleDeployConfig } from './example-deploy-config.ts';

const example = JSON.parse(filledExampleDeployConfig()) as {
  stages: Record<string, unknown>[];
} & Record<string, unknown>;
const [dev, prod] = example.stages;
const withProd = (changes: Record<string, unknown>) =>
  deployConfigSchema.safeParse({ ...example, stages: [dev, { ...prod, ...changes }] });

describe('deploy config', () => {
  it('accepts the example, with the apex and www in the zone', () => {
    expect(deployConfigSchema.safeParse(example).success).toBe(true);
  });

  it('refuses the example until its <your-domain> is replaced', () => {
    const result = deployConfigSchema.safeParse(JSON.parse(exampleDeployConfigText()));
    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path.join('.'))).toEqual(
      expect.arrayContaining([
        'hostedZone.zoneName',
        'stages.0.domainName',
        'stages.1.downloadsUrl',
        'stages.1.inboundEmail.addresses.0',
      ]),
    );
  });

  it('refuses domains outside the zone, and repeated ones', () => {
    expect(withProd({ domainName: 'example.org' }).success).toBe(false);
    expect(withProd({ redirectFrom: ['www.example.org'] }).success).toBe(false);
    expect(withProd({ redirectFrom: ['dev.newses.invalid'] }).success).toBe(false);
  });

  it("receives email only at the stage's domain, on one stage", () => {
    expect(withProd({ inboundEmail: { addresses: ['conduct@example.org'] } }).success).toBe(false);
    expect(withProd({ inboundEmail: { addresses: ['conduct@dev.newses.invalid'] } }).success).toBe(
      false,
    );
    const both = deployConfigSchema.safeParse({
      ...example,
      stages: [{ ...dev, inboundEmail: { addresses: ['conduct@dev.newses.invalid'] } }, prod],
    });
    expect(both.success).toBe(false);
  });

  it('needs an HTTPS downloads folder', () => {
    expect(withProd({ downloadsUrl: 'http://reader.newses.invalid/downloads/' }).success).toBe(
      false,
    );
    expect(withProd({ downloadsUrl: 'https://reader.newses.invalid/downloads' }).success).toBe(
      false,
    );
  });
});
