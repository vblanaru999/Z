import Link from "next/link";
import { ComparisonTable } from "../../../components/site/ComparisonTable";
import { SavingsBoard } from "../../../components/site/SavingsBoard";
import { SignUpForm } from "../../../components/site/SignUpForm";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <section className="df-hero" style={{ backgroundImage: "url(/site/vans-waterfront.jpg)", filter: "grayscale(0.2)" }}>
        <div className="df-deliver">DELIVER</div>
      </section>
      <section className="df-section df-center">
        <div className="df-wrap">
          <h1 className="df-page-title">
            <span>Delivered</span> For You
          </h1>
          <p>
            Suppliers can save time and money while getting the flexibility of a dedicated Delivery Force
            service.
          </p>
          <p>
            Outsource the fleet, lower the risk of a missed route, and keep the team focused on the work
            that is not driving.
          </p>
        </div>
      </section>
      <section className="df-section gray">
        <div className="df-wrap">
          <h2>
            Logistics Practices <span>To Free You</span>
          </h2>
          <p>
            Drivers work with real-time tracking, feedback from the route, and vehicles kept ready for short
            delivery windows. When a shipment is urgent, the same team can move medical supplies or
            time-critical documents.
          </p>
          <blockquote className="df-quote">
            Every one of your home-delivery provider’s actions reflects upon your company.
            <br />– Bogdan Momotyuk, CEO
          </blockquote>
          <p>
            <Link href="/contact-us">Contact a Delivery Force account specialist</Link> to talk through the
            route.
          </p>
        </div>
      </section>
      <section className="df-section">
        <div className="df-wrap">
          <h2>
            Fully Catered <span>Fleet</span>
          </h2>
          <p>
            Delivery Force runs more than one vehicle type so packages can travel securely. Vans and trucks
            carry tracking and reporting tools that show where a shipment is and how long each stop takes.
          </p>
        </div>
      </section>
      <ComparisonTable />
      <SavingsBoard />
      <section className="df-section">
        <div className="df-wrap df-split" style={{ padding: 0 }}>
          <div>
            <h2>Sign Up Process</h2>
            <ol>
              <li>Sign up</li>
              <li>Tell us your goals, wants, and needs</li>
              <li>Educate us on your customers’ needs</li>
              <li>Point out specifics about what you want from us</li>
              <li>Set your desired start date</li>
            </ol>
          </div>
          <SignUpForm />
        </div>
      </section>
    </>
  );
}
