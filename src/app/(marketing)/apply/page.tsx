import { SignUpForm } from "../../../components/site/SignUpForm";

export const metadata = { title: "Drive with us" };

const LOCATIONS = ["Renton, WA", "Everett, WA", "Seattle, WA", "Sumner, WA", "Portland, OR", "Kent, WA"];

export default function ApplyPage() {
  return (
    <>
      <section className="df-orange-band">
        <h1>Looking For a Great Career Opportunity?</h1>
      </section>
      <section className="df-section">
        <div className="df-wrap">
          <p>
            Delivery Force is hiring delivery drivers in Washington and Oregon. The work needs people who
            are flexible, dependable, and careful on the road. Choose a location and send a note, or call
            the Kent office.
          </p>
          <div className="df-locations">
            {LOCATIONS.map((location) => (
              <div key={location}>{location}</div>
            ))}
          </div>
          <h2>Key responsibilities</h2>
          <ul>
            <li>Handle and deliver packages on time</li>
            <li>Drive a company van safely</li>
            <li>Walk stairs and work outdoors in changing weather</li>
            <li>Load, unload, and scan packages</li>
            <li>Follow state and local driving laws</li>
          </ul>
          <h2>Requirements</h2>
          <ul>
            <li>21 years of age or older</li>
            <li>Authorized to work in the United States</li>
            <li>Able to speak and read English</li>
            <li>Flexible schedule, including weekends</li>
            <li>Clean driving record and a valid driver’s license</li>
            <li>Able to pass a background check and drug screening</li>
          </ul>
          <h2>Physical requirements</h2>
          <ul>
            <li>Lift up to 50 lbs during a 10-hour shift</li>
            <li>Walk, climb, reach, squat, bend, and kneel through the shift</li>
          </ul>
          <p>Job type: Full-time W2. One year of commercial driving is preferred.</p>
          <SignUpForm />
        </div>
      </section>
    </>
  );
}
