import { Link } from "react-router-dom";

const PaymentExamplePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            Engineering overview
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Payment implementation
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            How checkout, Razorpay redirection, and payment-status polling work
            together in the C24 buying flow.
          </p>
        </header>
        <br />
        <br />

        <section className="mb-10 overflow-hidden  bg-white shadow-sm">
          <div className="grid md:grid-cols-[1fr_auto] md:items-center">
            <div className="p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Reference
              </div>
              <br />
              <br />
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Implementation diagram
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore the architecture and end-to-end payment flow.
              </p>
              <p className="mt-5 text-sm text-slate-500">
                Owner{" "}
                <a
                  className="font-medium"
                  href="mailto:saniyamansuri2805@gmail.com"
                >
                  saniyamansuri2805@gmail.com
                </a>
              </p>
            </div>
            <div className="bg-slate-50 p-6 sm:p-8">
              <a
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                href="https://app.diagrams.net/#G1cry_x4KRPh4vRYfu67N99hOJhlYcYf7n#%7B%22pageId%22%3A%22fe5UAn29KyGcuIzdaK1w%22%7D"
                target="_blank"
                rel="noreferrer"
              >
                Open diagram
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
        <br />
        <br />

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">Payment flow</h2>
            <p className="mt-1 text-sm text-slate-500">
              Set up your payment account, then follow the checkout flow.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-xs font-bold uppercase text-amber-700">
                Setup
              </div>
              <h3 className="font-semibold text-slate-900">
                Configure Razorpay
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Create a Razorpay account and enable Test Mode. Configure the
                test API Key and API Secret in the{" "}
                <span className="font-medium text-slate-700">
                  c24-ui-buy-car
                </span>{" "}
                repository’s microfrontend. Also Use Chrome in non-secure mode
                to avoid CORS issues with Razorpay becuase API are integrated in
                Frontend as it was sample project.
              </p>
            </div>
            <br />
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                01
              </div>
              <h3 className="font-semibold text-slate-900">Start payment</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The pay button is available on the checkout page.
              </p>
              <Link
                className="mt-5 inline-flex rounded-md bg-slate-100 px-3 py-2 font-mono text-sm font-medium text-indigo-700 transition hover:bg-indigo-50"
                to="/buy/payment"
              >
                /buy/payment
              </Link>
            </div>
            <br />
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                02
              </div>
              <h3 className="font-semibold text-slate-900">
                Return from Razorpay
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                After completing or leaving the payment portal, the customer
                returns to the payment status page.
              </p>
              <Link
                className="mt-5 inline-flex rounded-md bg-slate-100 px-3 py-2 font-mono text-sm font-medium text-indigo-700 transition hover:bg-indigo-50"
                to="/buy/payment/status"
              >
                /buy/payment/status
              </Link>
            </div>
            <br />
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700">
                03
              </div>
              <h3 className="font-semibold text-slate-900">
                Poll payment status
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Zustand persists the payment Link ID, keeping it available after
                redirection so the status page can poll for the result.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Link ID persisted in Zustand
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PaymentExamplePage;
