import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import PrimaryButton from '@/components/structural/PrimaryButton';
import SecondaryButton from '@/components/structural/SecondaryButton';

export default function FinalCTA() {
  return (
    <Section id="final-cta">
      <Container>
        <div className="py-16 md:py-32">
          <div className="bg-primary rounded-lg p-12 md:p-16 text-center text-white">
            <Stack gap="lg" className="max-w-2xl mx-auto">
              <Headline level={2} className="text-white">
                TODO: Final CTA heading
              </Headline>
              <Subheadline className="text-white opacity-90">
                TODO: Final CTA closing pitch placeholder
              </Subheadline>
              <Stack direction="horizontal" gap="md" className="flex-wrap justify-center">
                <PrimaryButton href="#pricing" className="bg-bg text-primary hover:bg-surface-alt">
                  TODO: Primary CTA text
                </PrimaryButton>
                <SecondaryButton href="#features" className="border-white text-white hover:bg-primary-hover">
                  TODO: Secondary CTA text
                </SecondaryButton>
              </Stack>
            </Stack>
          </div>
        </div>
      </Container>
    </Section>
  );
}

