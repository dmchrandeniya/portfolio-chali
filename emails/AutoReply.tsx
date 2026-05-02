import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Tailwind,
} from '@react-email/components';

interface AutoReplyProps {
  name: string;
  senderName?: string;
  portfolioUrl?: string;
}

export default function AutoReply({
  name,
  senderName = 'Chalindu',
  portfolioUrl = 'https://chalinduhiran.com',
}: AutoReplyProps) {
  return (
    <Html>
      <Head />
      <Preview>Thanks for reaching out, {name} 👋</Preview>
      <Tailwind>
        <Body className="bg-slate-50 font-sans py-10">
          <Container className="bg-white rounded-2xl shadow-sm max-w-[560px] mx-auto overflow-hidden">
            {/* Hero */}
            <Section className="bg-gradient-to-br from-emerald-500 to-lime-500 px-8 py-12 text-center">
              <Text className="text-white text-5xl m-0 mb-2">👋</Text>
              <Heading className="text-white text-3xl font-bold m-0">
                Thanks, {name}!
              </Heading>
              <Text className="text-emerald-50 text-base m-0 mt-2">
                Your message landed safely.
              </Text>
            </Section>

            {/* Body */}
            <Section className="px-8 py-8">
              <Text className="text-slate-700 text-base leading-relaxed m-0">
                Hi {name},
              </Text>
              <Text className="text-slate-700 text-base leading-relaxed m-0 mt-4">
                Thanks for taking the time to reach out through my portfolio. I
                really appreciate it.
              </Text>
              <Text className="text-slate-700 text-base leading-relaxed m-0 mt-4">
                I&apos;ve received your message and I&apos;ll get back to you
                within <strong className="text-slate-900">24–48 hours</strong>.
                If it&apos;s urgent, feel free to reply directly to this email.
              </Text>

              <Section className="text-center mt-8">
                <Button
                  href={portfolioUrl}
                  className="bg-slate-900 text-white rounded-lg px-6 py-3 text-sm font-semibold no-underline box-border"
                >
                  Visit my portfolio
                </Button>
              </Section>

              <Hr className="border-slate-200 my-8" />

              <Text className="text-slate-700 text-base leading-relaxed m-0">
                Talk soon,
                <br />
                <strong className="text-slate-900">{senderName}</strong>
              </Text>
            </Section>

            {/* Footer */}
            <Section className="bg-slate-50 px-8 py-5 border-t border-slate-100">
              <Text className="text-slate-400 text-xs m-0 text-center">
                This is an automated reply, but a real human will respond soon.
              </Text>
              <Text className="text-slate-400 text-xs m-0 text-center mt-2">
                <Link
                  href={portfolioUrl}
                  className="text-emerald-600 no-underline"
                >
                  {portfolioUrl.replace(/^https?:\/\//, '')}
                </Link>
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
