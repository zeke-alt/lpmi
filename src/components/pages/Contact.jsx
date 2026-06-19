import { Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="w-screen max-w-6xloverflow-hidden">
      <div className="grid grid-cols-2 h-screen">
        <div className="bg-secondary w-full h-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0638020146903!2d3.9149414205465174!3d7.568023399889604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1039efdc948b4065%3A0xf9c47114ddf0d8ac!2sRoyal%20Seed%20Events%20Centre!5e0!3m2!1sen!2sng!4v1762946934269!5m2!1sen!2sng"
            className="w-full h-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="px-6 py-20 md:px-10 lg:px-20 flex flex-col gap-4">
          <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-secondary to-primary">
            Contact Us
          </h1>
          <p className="text-text-secondary text-sm">
            Your prayer requests, contributions, questions etc.
          </p>
          
          {/* FORM */}
          <form action="https://api.web3forms.com/submit" method="POST">
            <input
              type="hidden"
              name="access_key"
              value="33feec7f-86d7-4cda-b4a4-17d96b792003"
            />

            <div className="flex flex-col gap-8">
              {/* NAME */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder=" "
                  className="peer w-full border border-gray-300 rounded px-3 py-2 outline-none
                  focus:border-primary focus:ring-1 focus:ring-accent transition-all"
                />
                <label
                  className="absolute left-3 top-2 text-gray-400 text-sm pointer-events-none transition-all duration-300
                  peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                  peer-focus:-top-5 peer-focus:text-blue-500 peer-focus:text-sm"
                >
                  Your Name
                </label>
              </div>

              {/* MESSAGE */}
              <div className="relative">
                <textarea
                  name="message"
                  required
                  placeholder=" "
                  className="peer w-full border border-gray-300 rounded px-3 py-2 outline-none 
                  focus:border-primary focus:ring-1 focus:ring-accent transition-all"
                ></textarea>
                <label
                  className="absolute left-3 top-2 text-gray-400 text-sm pointer-events-none transition-all duration-300
                  peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                  peer-focus:-top-5 peer-focus:text-blue-500 peer-focus:text-sm"
                >
                  Your Message
                </label>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="btn-primary w-30 flex justify-center items-center gap-x-2"
              >
                Send <Send />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
export default Contact;