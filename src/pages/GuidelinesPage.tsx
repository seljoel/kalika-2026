import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import Markd from '../components/ui/markd';

const guidelinesData: ({ title: string; content: string[] } | { title: string; content: string; list: false })[] = [
  {
    title: 'General Rules',
    content: [
      'All participants must carry and produce their valid college ID card at all times during the fest.',
      'Each participant may represent only throughout the fest.',
      'All events will commence strictly as per the scheduled time. Late entries may result in disqualification.',
      'The decision of the official judges and organizers shall be final and binding.',
      'Any form of misconduct, indiscipline, or violation of the prescribed rules may result in immediate disqualification.',
      'The use of mobile phones during events is strictly prohibited unless explicitly permitted by the event guidelines or organizers.'
    ],
  },
  {
    title: 'Eligibility',
    content: [
      'Participation is open exclusively to bona fide students of TKM College of Engineering.',
      'Students from all academic years and departments are eligible to participate, subject to the rules specified for each event.',
      'Each department may nominate participants in accordance with the event-specific participation limits and guidelines.',
      'Faculty members and staff are not eligible to participate in events designated exclusively for students.',
    ],
  },
  {
    title: 'Registration',
    content: [
      'Registration Process: Registration for all events must be completed through the designated Department Representative.',
      'Spot Registration: Spot registration will be available only for off-stage events. Spot registration will not be permitted for stage events.',
      'Registration Deadlines: All registration deadlines are strict and will not be extended.',
      'Multiple Events: Participants may register for multiple events, provided that there are no scheduling conflicts between the events.'
    ],
  },
  {
    title: 'Event Conduct',
    content: [
      'Reporting Time: Participants must report to the venue at least 15 minutes before the scheduled start time.',
      'Registration Window: Event registration will begin 15 minutes before the scheduled start time and will close 5 minutes before the event.',
      'Stage Events – Waiting Time: A maximum waiting period of 1 minute will be allowed for participants of stage events. Participants who fail to report within this period may be disqualified.',
      'Time Limit: Stage events will have a strict time limit. Exceeding the allotted time may attract penalties.',
      'Props & Materials: All props and materials required for an event must be arranged by the participants unless otherwise specified in the event guidelines.',
      'Originality: Plagiarism or copying in any literary event will result in immediate disqualification.',
      'Background Tracks: Background tracks required for music or dance events must be submitted in advance as per the instructions of the organizing committee.'
    ],
  },
  {
    title: 'Scoring & Results',
    content: [
      'Event-wise Points: Points will be awarded to the 1st, 2nd, and 3rd positions in each event.',
      'Group Events: 1st Prize: 10 points, 2nd Prize: 5 points, 3rd Prize: 3 points',
      'Individual Events: 1st Prize: 5 points, 2nd Prize: 3 points, 3rd Prize: 1 point',
      'Overall Championship: Points earned by participants will be accumulated at the department level and will contribute towards determining the overall championship.',
      'Result Publication: Official results will be published after verification by the organizing committee.',
      'Result Disputes: Any dispute regarding the announced results must be raised within 30 minutes of the announcement of the result, following the prescribed appeal procedure.',
      'Final Authority: The decision of the official judging panel and organizing committee shall be final and binding, subject to the prescribed appeal process.',
    ],
  },
  {
    title: 'Appeal Guidelines',
    content: [
      '**Time Limit for Appeal**: All appeals must be submitted **within 30 minutes of the official announcement of the result**. Appeals submitted after the specified time limit will not be considered.',
      '**Presence of Department Representative**: The **concerned Department Representative (DR)** of the participant must be present **along with the participant** while submitting the appeal request.',
      '**Written Appeal Request**: The appeal must be **submitted in written form**, clearly stating the reason and details of the appeal.',
      '**Signature and Submission**: The written appeal request must be **signed by the concerned Department Representative** and personally handed over to the designated authority/appeal committee.',
      '**Genuine Grounds Only**: An appeal will be considered only if the request is **genuine, relevant, and in accordance with the prescribed guidelines**.',
      '**Unnecessary Appeals**: **Unnecessary, frivolous, or unsupported appeal requests are strongly discouraged** and may not be considered by the authority.',
      '**Decision of the Authority**: All appeals will be reviewed by the designated authority, and the decision taken after reviewing the appeal will be considered final.',],
  },
  {
    title: 'Appeal Letter Format',
    list: false,
    content:
      `1. **Left Margin:** A proper margin on the *left side* of the letter is mandatory.
2. **Heading:** The heading may be placed at the *top centre* of the letter. It is optional.
3. **Chest No.:** The *Chest No.* must be mentioned at the *top-right corner*.
4. **Recipient:**

    **To**
    
    **The Organizing Committee – Kalika ’26**
5. **Date:** The date must be mentioned below the recipient details.
6. **Subject:** The subject of the letter must be clearly mentioned below the date.
7. **Content:** The main content of the letter should be written clearly below the subject.
8. **Signature:** At the bottom of the letter, mention:
   * Department Representative’s Name
   * Department
   * Signature
9. **Envelope:** The envelope must contain:
   * Event Name
   * Department
   * Chest No.
   * Time of submission of the envelope to the Registration Team.`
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
  index
}: {
  title: string;
  content: string | string[];
  list: boolean;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div
      className={`rounded-xl border transition-all ${isOpen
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
          {typeof content === "string" ?
            <div className='leading-relaxed text-sm text-kalika-cream'> <Markd content={content} /></div>
            : <ul className="space-y-2">
              {content.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-kalika-cream">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kalika-gold/40" />
                  <Markd content={item} />
                </li>
              ))}
            </ul>}

        </div>
      )}
    </div>
  );
}

export default function GuidelinesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <title>Guidelines - Kalika 2026, TKMCE</title>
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
          All participants are expected to read and follow these guidelines. Violation of any rule may lead to disqualification.
        </p>
      </div>

      {/* Accordion */}
      <div className="stagger space-y-3">
        {guidelinesData.map((section, index) => (
          <AccordionItem
            key={section.title}
            title={section.title}
            content={section.content}
            list={typeof section.content !== "string"}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
