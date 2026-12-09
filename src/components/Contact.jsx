
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaArrowRight } from "react-icons/fa";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_fhojsbl",
        "template_h8sp2si",
        formRef.current,
        {
          publicKey: "5ALTB6pfXD0y22T1Y",
        }
      );

      setStatus("Message sent successfully! I will contact you soon.");
      formRef.current.reset();
    } catch (error) {
  console.error("Email error status:", error.status);
  console.error("Email error text:", error.text);
  setStatus(`Failed: ${error.text || "Please try again."}`);
}
};

  return (
    <div id="Contact" className="py-20 bg-[#05051f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-center text-white">
            Get In <span className="text-cyan-500">Touch</span>
          </h1>
          <p className="text-center text-white">
            Have a project in mind or want to discuss opportunities?
            Feel free to contact me.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="from_name"
                className="text-white bg-transparent px-4 py-3 w-full border border-zinc-600 rounded-xl outline-none focus:border-cyan-500"
                placeholder="Enter Your Name"
                type="text"
                autoComplete="name"
                required
              />

              <input
                name="from_email"
                className="text-white bg-transparent px-4 py-3 w-full border border-zinc-600 rounded-xl outline-none focus:border-cyan-500"
                placeholder="Enter Your Email"
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <input
              name="subject"
              className="text-white bg-transparent px-4 py-3 w-full border border-zinc-600 rounded-xl outline-none focus:border-cyan-500"
              placeholder="Enter Subject"
              type="text"
              required
            />

            <textarea
              name="message"
              className="text-white bg-transparent px-4 py-3 w-full border border-zinc-600 rounded-xl outline-none focus:border-cyan-500 h-40 resize-y"
              placeholder="Enter Your Message"
              required
            />

            <div className="flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-8 py-4 bg-cyan-800 text-white cursor-pointer hover:bg-cyan-700 transition rounded-full disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
                <FaArrowRight className="text-sm" />
              </button>

              {status && (
                <p role="status" className="text-center text-white">
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
