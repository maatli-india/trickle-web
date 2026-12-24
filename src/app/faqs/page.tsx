import { AccountPage } from "@/components/account/account-page";

const sections = [
  { title: "Getting started", questions: [
    ["What is Trickle?", "Trickle connects parcel senders with travellers who are already heading in the right direction, and riders with drivers going the same way. A sender says what they want to send and what they'll pay; a traveller shares an existing journey and the room they have."],
    ["How do I create an account?", "Enter your Indian mobile number, request an OTP, and verify the six-digit code. New users then add their name, email, gender, and date of birth to complete the profile."],
    ["Can I use Trickle on my phone?", "Yes. The Trickle app for Android and iOS is where parcels, rides and requests are managed; this site covers your account, tracking links and help."],
  ]},
  { title: "Sending a parcel", questions: [
    ["How do I find a traveller?", "Tap + in the app and choose \"Let Trickle Find It\". Set your route, the day you want to send, the parcel size and what it is, and your price. Trickle sends it to every traveller going that way on that day; the first one to accept gets it. You can also search travellers yourself from Home and request a particular trip."],
    ["How long does it take?", "Your request stays live for 10 minutes. The travellers see your price, name and rating; the first to accept takes it, and you see their name and rating straight away. You then have 30 minutes to pay. If nobody accepts, resend it at a higher price or pick another day with one tap."],
    ["What should I tell the traveller?", "Pick the parcel size and what it is (documents, gifts, clothes, food, electronics, other) and confirm it contains nothing prohibited. Do not include passwords or OTPs anywhere in the app."],
    ["How do I pay?", "Through the app's checkout after a traveller accepts. The money is held until the delivery is completed. Never pay a traveller directly outside the app."],
  ]},
  { title: "Sharing a journey", questions: [
    ["How do I post my journey?", "Open Post a trip on Home, add your departure and arrival locations, travel dates, mode, and available parcel capacity, then submit your plan."],
    ["How do I get parcel requests?", "Two ways. Senders can request your trip directly, which you accept, decline or counter. And \"Let Trickle Find It\" requests pop up in the app with a fixed price, the sender's name and rating, and what you'll earn: the first traveller to accept gets it, the others see \"Taken\". You can skip any request."],
    ["What happens after I accept?", "The sender has 30 minutes to pay. Once paid, the request is confirmed with your trip. If they don't pay in time, it goes back to other travellers and nothing is recorded against you."],
    ["Can I update or cancel a travel plan?", "Use your account travel history to review posted plans. Plan updates and cancellation depend on the current plan status and the permissions available to your account."],
  ]},
  { title: "Rides", questions: [
    ["How do I get a ride?", "In the app, switch Home to Rides, pick where you're going and when, and choose a ride. Each ride shows the price per seat and the seats left. Send a seat request; the driver confirms it."],
    ["How do I offer a ride?", "Tap + and choose Offer a Ride. Add your route, date and time, vehicle, seats to offer and price per seat. Riders request seats and you accept or decline each one."],
  ]},
  { title: "Safety and support", questions: [
    ["How are pickup details shared?", "Your route and parcel details are shared with the traveller when you send a request; contact details follow once it's confirmed. Use a clear, public handoff location and confirm the parcel description at pickup."],
    ["What should I do if a plan changes?", "Contact the other participant promptly and keep the agreed route and timing clear. For a serious issue, contact Trickle support with the relevant request, trip, or match reference."],
    ["How can I contact support?", "Email support@trickle.org.in with the relevant request, trip, payment, or handoff details. Never send an OTP, password, or other secret credential."],
  ]},
];

export default function FaqsPage() {
  return (
    <AccountPage eyebrow="Help centre" title="Frequently asked questions" description="Quick answers about sending parcels, sharing journeys, and using Trickle.">
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-4 text-xl font-semibold text-[#183b3a]">{section.title}</h2>
            <div className="space-y-3">
              {section.questions.map(([question, answer]) => (
                <details key={question} className="border-t border-[#ded8ce] bg-[#fbfaf7] px-6 py-5">
                  <summary className="cursor-pointer list-none font-semibold text-[#183b3a]">{question}</summary>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-[#62645f]">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </AccountPage>
  );
}
