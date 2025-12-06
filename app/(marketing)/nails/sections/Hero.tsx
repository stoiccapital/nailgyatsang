import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import PrimaryButton from '@/components/structural/PrimaryButton';
import SecondaryButton from '@/components/structural/SecondaryButton';

export default function Hero() {
  return (
    <Section id="hero">
      <Container>
        <div className="py-16 md:py-32">
          <Stack gap="lg" className="items-center text-center max-w-3xl mx-auto">
            <Headline level={1}>
              TODO: Hero headline
            </Headline>
            
            <Subheadline>
              TODO: Hero subtitle placeholder text
            </Subheadline>
            
            <Stack direction="horizontal" gap="md" className="flex-wrap justify-center">
              <PrimaryButton href="#pricing">
                TODO: Primary CTA text
              </PrimaryButton>
              <SecondaryButton href="#features">
                TODO: Secondary CTA text
              </SecondaryButton>
            </Stack>
            
            <div className="w-full aspect-video bg-surface rounded-md flex items-center justify-center">
              <p className="text-text opacity-75">TODO: Hero media placeholder</p>
            </div>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

