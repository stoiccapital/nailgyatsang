import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';
import PrimaryButton from '@/components/structural/PrimaryButton';
import SecondaryButton from '@/components/structural/SecondaryButton';

export default function Pricing() {
  return (
    <Section id="pricing">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: Pricing heading
              </Headline>
              <Subheadline>
                TODO: Pricing subtitle placeholder
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[1, 2, 3].map((item) => (
              <div key={item} className={`p-8 bg-bg border-2 rounded-md ${item === 2 ? 'border-primary' : 'border-surface'}`}>
                <Stack gap="md">
                  <Headline level={3}>
                    TODO: Plan Name {item}
                  </Headline>
                  <div>
                    <Headline level={3} className="inline text-heading">
                      TODO: $XX
                    </Headline>
                    <span className="text-text">/month</span>
                  </div>
                  <Paragraph>
                    TODO: Plan description placeholder
                  </Paragraph>
                  <Stack gap="sm">
                    {[1, 2, 3, 4].map((feature) => (
                      <div key={feature} className="flex items-center gap-4">
                        <span className="text-primary">✓</span>
                        <Paragraph className="text-sm">TODO: Feature {feature}</Paragraph>
                      </div>
                    ))}
                  </Stack>
                  <div className="pt-4">
                    {item === 2 ? (
                      <PrimaryButton href="#" className="w-full text-center">
                        TODO: Primary CTA
                      </PrimaryButton>
                    ) : (
                      <SecondaryButton href="#" className="w-full text-center">
                        TODO: Secondary CTA
                      </SecondaryButton>
                    )}
                  </div>
                </Stack>
              </div>
            ))}
            </Grid>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

