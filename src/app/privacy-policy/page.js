import Footer from "../../components/Footer";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-[#001324] pt-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#4299ff] rounded-full opacity-10 blur-[128px]" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-500 rounded-full opacity-10 blur-[128px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 relative">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Privacy Policy
          </h1>
          <p className="text-[#4299ff] mb-8 inline-block px-4 py-1 rounded-full bg-[#4299ff]/10 backdrop-blur-sm border border-[#4299ff]/20">
            Effective Date: Jan, 2024
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/[0.02] rounded-3xl p-8 shadow-[0_0_50px_-12px_rgba(66,153,255,0.15)] border border-white/10">
          <div className="prose prose-invert max-w-none">
            <p className="mb-8 text-lg text-gray-300 leading-relaxed">
              Lumionix, Inc. ("we," "us," or "our") is committed to protecting
              your privacy. This Privacy Policy outlines how the KOMET Camera
              Trigger App ("App") collects, uses, and safeguards data. By using
              the App, you agree to this policy.
            </p>

            <div className="space-y-8">
              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    1
                  </span>
                  Company Information
                </h2>
                <ul className="list-none space-y-3 text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                    Company Name: Lumionix, Inc.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                    Address: 651 N Broad St, Suite 206, Middletown, DE 19709,
                    USA
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                    EIN: 37-2006640
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                    Contact: hello@lumionix.com
                  </li>
                </ul>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    2
                  </span>
                  Data Collection and Usage
                </h2>
                <p className="mb-6 text-gray-300">
                  The KOMET Camera Trigger App is designed to prioritize user
                  privacy. Here's how data is handled:
                </p>

                <div className="space-y-6">
                  <div className="rounded-xl bg-black/30 p-4">
                    <h3 className="text-xl font-semibold mb-3 text-white">
                      Data We Do Not Collect
                    </h3>
                    <ul className="list-none space-y-2 text-gray-300">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                        No Personal Data: The App does not collect personal
                        information
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                        No Access to Contacts or Camera: The App does not access
                        your phone's contacts or camera
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-black/30 p-4">
                    <h3 className="text-xl font-semibold mb-3 text-white">
                      Data We Collect and Use
                    </h3>
                    <ul className="list-none space-y-2 text-gray-300">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        GPS Data: For geotagging features only
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        WiFi Connection: For KOMET Device control
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        Image Transfer: For DSLR to phone transfers
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    3
                  </span>
                  Third-Party Services
                </h2>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="mb-4 text-gray-300">
                    We use Firebase for the following purposes:
                  </p>
                  <ul className="list-none space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                      Firmware Updates: Firebase facilitates firmware updates
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                      Push Notifications: For firmware update notifications
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                      Data Handling: Anonymized diagnostic data collection
                    </li>
                  </ul>
                  <p className="mt-4 text-gray-300">
                    For more information, refer to
                    <a
                      href="https://firebase.google.com/support/privacy"
                      className="text-[#4299ff] hover:underline ml-1 relative inline-flex items-center"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Firebase Privacy
                      <span className="absolute -bottom-px left-0 w-full h-px bg-gradient-to-r from-[#4299ff]/0 via-[#4299ff] to-[#4299ff]/0"></span>
                    </a>
                  </p>
                </div>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    4
                  </span>
                  User Rights
                </h2>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="mb-4 text-gray-300">
                    You retain control over your data and may adjust the
                    following settings:
                  </p>
                  <ul className="list-none space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                      GPS Access: Manageable via phone settings
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4299ff]"></span>
                      Push Notifications: Configurable in notification settings
                    </li>
                  </ul>
                </div>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    5
                  </span>
                  Data Security
                </h2>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-300">
                    We implement industry-standard security measures to
                    safeguard your data, including encryption for data
                    transmission between your phone and the KOMET Device.
                  </p>
                </div>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    6
                  </span>
                  Children's Privacy
                </h2>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-300">
                    The App is not intended for children under the age of 13. We
                    do not knowingly collect data from children.
                  </p>
                </div>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    7
                  </span>
                  Changes to this Privacy Policy
                </h2>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-300">
                    We reserve the right to update this Privacy Policy as
                    needed. Users will be notified of significant changes via
                    the App or email, where applicable.
                  </p>
                </div>
              </section>

              <section className="rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent p-6 hover:from-white/[0.08] transition-colors duration-300 border border-white/10">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#4299ff]">
                  <span className="w-8 h-8 rounded-lg bg-[#4299ff]/20 flex items-center justify-center text-lg">
                    8
                  </span>
                  Contact Us
                </h2>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-300">
                    If you have any questions or concerns regarding this Privacy
                    Policy, please contact us:
                    <br />
                    Email:{" "}
                    <a
                      href="mailto:hello@lumionix.com"
                      className="text-[#4299ff] hover:underline relative inline-flex items-center group"
                    >
                      hello@lumionix.com
                      <span className="absolute -bottom-px left-0 w-full h-px bg-gradient-to-r from-[#4299ff]/0 via-[#4299ff] to-[#4299ff]/0 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </a>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
