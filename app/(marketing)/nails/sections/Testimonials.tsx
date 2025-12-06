import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';

export default function Testimonials() {
  return (
    <Section id="testimonials">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: Testimonials heading
              </Headline>
              <Subheadline>
                TODO: Testimonials subtitle placeholder
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="p-8 bg-bg border border-surface rounded-md">
                <Stack gap="sm">
                  <Paragraph className="text-lg italic">
                    &ldquo;TODO: Testimonial quote placeholder text&rdquo;
                  </Paragraph>
                  <div>
                    <Headline level={3} className="text-heading text-base font-semibold">
                      TODO: Name {item}
                    </Headline>
                    <Paragraph className="text-sm">TODO: Role {item}</Paragraph>
                  </div>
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

