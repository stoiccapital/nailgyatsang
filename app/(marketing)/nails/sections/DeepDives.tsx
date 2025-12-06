import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Paragraph from '@/components/structural/Paragraph';

export default function DeepDives() {
  return (
    <Section id="deep-dives">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: Deep Dives heading
              </Headline>
              <Subheadline>
                TODO: Deep Dives subtitle placeholder
              </Subheadline>
            </Stack>
            
            <Stack gap="xl">
            {[1, 2, 3].map((item) => (
              <div key={item} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={item % 2 === 0 ? 'md:order-2' : ''}>
                  <div className="aspect-video bg-surface rounded-md flex items-center justify-center">
                    <p className="text-text opacity-75">TODO: Deep Dive media {item}</p>
                  </div>
                </div>
                <div className={item % 2 === 0 ? 'md:order-1' : ''}>
                  <Stack gap="sm">
                    <Headline level={3}>
                      TODO: Deep Dive Title {item}
                    </Headline>
                    <Paragraph>
                      TODO: Deep Dive explanation placeholder text
                    </Paragraph>
                    <Paragraph>
                      TODO: Additional technical detail placeholder
                    </Paragraph>
                  </Stack>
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

