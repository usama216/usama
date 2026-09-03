const Contact = () => {

  const handleMailClick = () => {
    window.open("mailto:usamajawad125@gmail.com", "_self");
  };


  return (
    <section
      id="contact"
      className="max-w-contentContainer mx-auto py-10 xl:py-32 flex flex-col gap-4 items-center justify-center"
    >
      <p className="font-titleFont text-lg text-textGreen font-semibold flex items-center tracking-wide">
        05. What’s Next?
      </p> 
      <h2 className="font-titleFont text-5xl font-semibold">Get In Touch</h2>
      <p className="max-w-[600px] text-center text-textDark">
        Need a full stack developer for a React, Next.js, Node.js, or SaaS
        project? I am open to freelance, contract, and full-time work. Send a
        note about your product and I will get back to you.
      </p><p className="max-w-[600px] text-center text-textGreen">
  <a href="mailto:usamajawad125@gmail.com">usamajawad125@gmail.com</a>
</p>

      <button
        onClick={handleMailClick}
        className="w-40 h-14 border border-textGreen mt-6 font-titleFont text-sm text-textGreen tracking-wider rounded-md hover:bg-hoverColor duration-300"
      >
        Say Hello
      </button>
      {/* <a href="mailto:usamajawad125@gmail.com">
        <button className="w-40 h-14 border border-textGreen mt-6 font-titleFont text-sm text-textGreen tracking-wider rounded-md hover:bg-hoverColor duration-300">
          Say Hello
        </button>
      </a> */}
    </section>
  );
};

export default Contact;
