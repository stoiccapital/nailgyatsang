import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';

export default function UseCases() {
  return (
    <Section id="use-cases">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: Use Cases heading
              </Headline>
              <Subheadline>
                TODO: Use Cases subtitle placeholder
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="p-8 bg-bg border border-surface rounded-md">
                <Stack gap="sm">
                  <Headline level={3}>
                    TODO: Use Case Title {item}
                  </Headline>
                  <Paragraph>
                    TODO: Use Case description placeholder
                  </Paragraph>
                  <p className="text-sm text-text opacity-75">TODO: Optional metric</p>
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

