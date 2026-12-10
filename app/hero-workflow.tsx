import { ClipboardCheck, Inbox, Workflow } from "lucide-react";
import styles from "./hero-workflow.module.css";

const examples = [
  {
    id: "calls",
    label: "Missed calls",
    steps: [
      "A customer calls after hours",
      "An AI receptionist records their request",
      "Your team receives a callback summary",
    ],
  },
  {
    id: "follow-ups",
    label: "Slow follow-ups",
    steps: [
      "A prospect submits an inquiry",
      "A workflow sends an acknowledgment",
      "Your team gets a follow-up reminder",
    ],
  },
  {
    id: "inquiries",
    label: "Repeat inquiries",
    steps: [
      "A customer asks a common question",
      "An AI chatbot checks your help content",
      "The customer gets an answer or is routed to your team",
    ],
  },
];

const stages = [
  { label: "Trigger", Icon: Inbox },
  { label: "Automation", Icon: Workflow },
  { label: "Outcome", Icon: ClipboardCheck },
];

export default function HeroWorkflow() {
  return (
    <section className={styles.panel} id="example-workflow" aria-labelledby="workflow-heading">
      <h2 id="workflow-heading">Explore an example workflow</h2>
      <fieldset className={styles.choices}>
        <legend>Choose a business challenge</legend>
        <div className={styles.options}>
          {examples.map(({ id, label }, index) => (
            <label className={styles.option} key={id}>
              <input type="radio" name="hero-workflow" value={id} defaultChecked={index === 0} aria-controls={`workflow-${id}`} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {examples.map(({ id, label: challenge, steps }) => (
        <ol className={styles.steps} key={id} id={`workflow-${id}`} data-workflow={id} aria-label={`${challenge} workflow`}>
          {stages.map(({ label, Icon }, index) => (
            <li className={styles.step} key={label}>
              <span className={styles.icon}><Icon size={19} aria-hidden="true" /></span>
              <div>
                <span className={styles.stage}>{label}</span>
                <p>{steps[index]}</p>
              </div>
            </li>
          ))}
        </ol>
      ))}
    </section>
  );
}
