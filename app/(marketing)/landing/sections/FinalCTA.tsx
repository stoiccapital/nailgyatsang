import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import PrimaryButton from '@/components/structural/PrimaryButton';
import SecondaryButton from '@/components/structural/SecondaryButton';

export default function FinalCTA() {
  return (
    <Section id="final-cta" spacing="emphasis">
      <Container>
        <div>
          <div className="bg-primary rounded-lg p-48 md:p-64 text-center text-white">
            <Stack gap="lg" className="max-w-2xl mx-auto">
              <Headline level={2} className="text-white">
                Ready for Cute, Long-Lasting Bad-Bitch Nails?
              </Headline>
              <Subheadline className="text-white opacity-90">
                Affordable sets, clean shaping and safe space energy — all from a cozy home studio in Luzern.
              </Subheadline>
              <Stack direction="horizontal" gap="md" className="flex-wrap justify-center">
                <PrimaryButton href="#pricing" variant="inverted">
                  Book Your Appointment
                </PrimaryButton>
                <SecondaryButton href="#features" variant="inverted">
                  See Services
                </SecondaryButton>
              </Stack>
            </Stack>
          </div>
        </div>
      </Container>
    </Section>
  );
}

