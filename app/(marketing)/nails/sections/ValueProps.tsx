import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';

export default function ValueProps() {
  return (
    <Section id="value-props">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl" className="text-center">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: Value Props heading
              </Headline>
              <Subheadline>
                TODO: Value Props subtitle placeholder
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="p-8 bg-bg border border-surface rounded-md">
                <Stack gap="sm">
                  <div className="w-12 h-12 bg-surface rounded-md flex items-center justify-center">
                    <p className="text-heading text-xs">Icon</p>
                  </div>
                  <Headline level={3}>
                    TODO: Value Card Title {item}
                  </Headline>
                  <Paragraph>
                    TODO: Value Card body text placeholder
                  </Paragraph>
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

