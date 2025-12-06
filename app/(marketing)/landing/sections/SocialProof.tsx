import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';

export default function SocialProof() {
  return (
    <Section id="social-proof" spacing="standard">
      <Container>
        <div>
          <Stack gap="lg" className="text-center">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                Loved by Girlies in Luzern
              </Headline>
              <Subheadline>
                Students and young professionals trust Nailgyatsang for cute, clean, long-lasting nails — without luxury pricing.
              </Subheadline>
            </Stack>
            
            <Grid cols={6} gap="lg">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="flex items-center justify-center h-16 bg-surface rounded-md">
                <p className="text-sm text-text">Client {item}</p>
              </div>
            ))}
            </Grid>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

