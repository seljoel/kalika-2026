import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

const guidelinesData = [
  {
    title: 'General Rules',
    content: [
      'All participants must carry their college ID card at all times during the fest.',
      'Each participant can represent only one department.',
      'Events will start strictly on time. Late entries may be disqualified.',
      'The decision of the judges and organizers is final and binding.',
      'Any form of misbehavior or violation of rules will lead to immediate disqualification.',
      'Use of mobile phones during events is prohibited unless specified.',
    ],
  },
  {
    title: 'Eligibility',
    content: [
      'Only bona fide students of TKM College of Engineering are eligible to participate.',
      'Students from all years and all departments can participate.',
      'Each department can send participants as per the event-specific rules.',
      'Faculty and staff are not eligible for student events.',
    ],
  },
  {
    title: 'Registration',
    content: [
      'Registration for events must be done through the designated department representative.',
      'Spot registration is available for select events — look for the "Spot Reg" badge on event cards.',
      'Registration deadlines are strict and will not be extended.',
      'Participants can register for multiple events as long as there are no time conflicts.',
    ],
  },
  {
    title: 'Event Conduct',
    content: [
      'Participants must report to the venue at least 15 minutes before the scheduled start time.',
      'Stage events will have a strict time limit. Exceeding the time limit will attract penalty.',
      'All props and materials needed for events must be arranged by the participants unless otherwise specified.',
      'Plagiarism or copying in any literary event will result in immediate disqualification.',
      'Background tracks for music or dance events must be submitted in advance.',
    ],
  },
  {
    title: 'Scoring & Results',
    content: [
      'Points will be awarded for 1st, 2nd, and 3rd positions in each event.',
      'Points are accumulated at the department level for the overall championship.',
      'Results will be published on this website after verification.',
      'Any disputes regarding results must be raised within 30 minutes of announcement.',
    ],
  },
  {
    title: 'Code of Conduct',
    content: [
      'Respect all fellow participants, judges, and organizers.',
      'Maintain discipline and decorum on campus throughout the fest.',
      'Damage to college property will be the responsibility of the concerned department.',
      'Alcohol and other intoxicants are strictly prohibited.',
      'Participants are expected to maintain the highest standards of sportsmanship.',
    ],
  },
];

function AccordionItem({
  title,
  content,
  isOpen,
  onToggle,
  index,
}: {
  title: string;
  content: string[];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div
      className={`rounded-xl border transition-all ${
        isOpen
          ? 'border-kalika-gold/30 bg-kalika-gold/5'
          : 'border-kalika-gold/10 bg-kalika-surface'
      }`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="font-serif text-lg font-semibold text-kalika-cream">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-kalika-gold" />
        ) : (
          <ChevronDown className="h-5 w-5 text-kalika-cream/30" />
        )}
      </button>
      {isOpen && (
        <div className="animate-fadeIn border-t border-kalika-gold/10 px-5 py-4">
          <ul className="space-y-2">
            {content.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-kalika-cream/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kalika-gold/40" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function GuidelinesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 animate-fadeInUp">
        <h1 className="flex items-center gap-3 font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">
          <BookOpen className="h-8 w-8" />
          Guidelines
        </h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Rules and regulations for KALIKA 2026</p>
      </div>

      {/* Important notice */}
      <div className="mb-8 rounded-xl border border-kalika-gold/25 bg-kalika-gold/5 p-5 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        <p className="text-sm font-medium text-kalika-gold">
          📋 All participants are expected to read and follow these guidelines. Violation of any rule may lead to disqualification.
        </p>
      </div>

      {/* Accordion */}
      <div className="stagger space-y-3">
        {guidelinesData.map((section, index) => (
          <AccordionItem
            key={section.title}
            title={section.title}
            content={section.content}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
