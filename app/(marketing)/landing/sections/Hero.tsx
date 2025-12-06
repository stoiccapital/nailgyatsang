import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import PrimaryButton from '@/components/structural/PrimaryButton';
import SecondaryButton from '@/components/structural/SecondaryButton';

export default function Hero() {
  return (
    <Section id="hero" spacing="emphasis">
      <Container>
        <div>
          <Stack gap="lg" className="items-center text-center max-w-3xl mx-auto">
            <Headline level={1}>
              Bad-Bitch Nails for Girlies Who Love Looking Put Together
            </Headline>
            
            <Subheadline>
              Affordable, long-lasting nails done in a cozy home studio in Luzern. Cute vibes, clean work, perfect shaping — always.
            </Subheadline>
            
            <Stack direction="horizontal" gap="md" className="flex-wrap justify-center">
              <PrimaryButton href="#pricing">
                Book Your Appointment
              </PrimaryButton>
              <SecondaryButton href="#features">
                See Services
              </SecondaryButton>
            </Stack>
            
            <div className="w-full aspect-video bg-surface rounded-md flex items-center justify-center">
              <p className="text-text opacity-75">Nailgyatsang nail sets preview</p>
            </div>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

