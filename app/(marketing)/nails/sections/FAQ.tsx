import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Paragraph from '@/components/structural/Paragraph';

export default function FAQ() {
  return (
    <Section id="faq">
      <Container>
        <div className="py-12 md:py-16">
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                TODO: FAQ heading
              </Headline>
              <Subheadline>
                TODO: FAQ subtitle placeholder
              </Subheadline>
            </Stack>
            
            <div className="max-w-3xl mx-auto">
              <Stack gap="lg">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="p-8 bg-bg border border-surface rounded-md">
                  <Stack gap="sm">
                    <Headline level={3}>
                      TODO: Question {item}?
                    </Headline>
                    <Paragraph>
                      TODO: Answer placeholder text for FAQ item {item}
                    </Paragraph>
                  </Stack>
                </div>
              ))}
              </Stack>
            </div>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

