import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Paragraph from '@/components/structural/Paragraph';

export default function Features() {
  return (
    <Section id="features">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: Features heading
              </Headline>
              <Subheadline>
                TODO: Features subtitle placeholder
              </Subheadline>
            </Stack>
            
            <Stack gap="xl">
            {[1, 2, 3].map((item) => (
              <div key={item} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <Stack gap="sm">
                    <div className="w-12 h-12 bg-surface rounded-md flex items-center justify-center">
                      <p className="text-heading text-xs">Icon</p>
                    </div>
                    <Headline level={3}>
                      TODO: Feature Title {item}
                    </Headline>
                    <Paragraph>
                      TODO: Feature description placeholder text
                    </Paragraph>
                    <Paragraph>
                      TODO: Additional feature detail placeholder
                    </Paragraph>
                  </Stack>
                </div>
                <div className="aspect-video bg-surface rounded-md flex items-center justify-center">
                  <p className="text-text opacity-75">TODO: Feature media {item}</p>
                </div>
              </div>
            ))}
            </Stack>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

