import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Tailwind,
} from '@react-email/components';

interface InquiryNotificationProps {
  name: string;
  email: string;
  message: string;
}

export default function InquiryNotification({
  name,
  email,
  message,
}: InquiryNotificationProps) {
  return (
    <Html>
      <Head />
      <Preview>New portfolio inquiry from {name}</Preview>
      <Tailwind>
        <Body className="bg-slate-50 font-sans py-10">
          <Container className="bg-white rounded-2xl shadow-sm max-w-[560px] mx-auto overflow-hidden">
            {/* Accent header */}
            <Section className="bg-gradient-to-r from-emerald-500 to-lime-500 px-8 py-6">
              <Text className="text-white text-xs uppercase tracking-widest m-0 font-semibold">
                Portfolio Inquiry
              </Text>
              <Heading className="text-white text-2xl font-bold m-0 mt-1">
                New message from {name}
              </Heading>
            </Section>

            {/* Body */}
            <Section className="px-8 py-8">
              <Text className="text-slate-500 text-xs uppercase tracking-wider m-0 mb-1">
                From
              </Text>
              <Text className="text-slate-900 text-base font-medium m-0">
                {name}
              </Text>
              <Text className="text-emerald-600 text-sm m-0 mt-1">{email}</Text>

              <Hr className="border-slate-200 my-6" />

              <Text className="text-slate-500 text-xs uppercase tracking-wider m-0 mb-2">
                Message
              </Text>
              <Section className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                <Text className="text-slate-700 text-base leading-relaxed m-0 whitespace-pre-wrap">
                  {message}
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="bg-slate-50 px-8 py-5 border-t border-slate-100">
              <Text className="text-slate-400 text-xs m-0 text-center">
                Sent from your portfolio contact form
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
