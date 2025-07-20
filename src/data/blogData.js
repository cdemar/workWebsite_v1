export const blogData = [
  {
    id: 1,
    title: "The CIA Triad: Definition, Components and Examples",
    slug: "cia-triad", // SEO-friendly slug
    date: "2024-01-27", // Use YYYY-MM-DD format for easy sorting
    excerpt:
      "Discover the three essential pillars of information security—Confidentiality, Integrity, and Availability—and how treating them like a three‑legged stool ensures your cybersecurity strategy is balanced and strong. I break down what each ‘leg’ means, where they might conflict, and show real‑world examples in healthcare and e‑commerce to help you apply the triad in practice.",
    image: "triangle.jpg", // Replace with your image path
    content: `
      <img src="/CIA_Triad.png" alt="CIA Triad"/>
      <p>Image by <a href="https://www.nist.gov/image/cia-triad" target="_blank">NIST</a></p>
      <p>The CIA triad is the three pillars of information security: Confidentiality, Integrity, and Availability.</p>
      <ul>
        <li><b>Confidentiality</b> keeps one's data private. This implies that only authorized users and processes should be able to access or modify data.</li>
        <li><b>Integrity</b> means that the data is guarded against improper modification or destruction of information. This also ensures that the information is genuine and can't be denied by the sender or receiver.</li>
        <li><b>Availability</b> allows data to be accessed reliably in a timely fashion by authorized users to use and obtain.</li>
      </ul>
      <p>On its own, each one could be seen as an important piece of the puzzle. However, to fully see the picture, one must first put each piece together (why it's called the triad). When that is accomplished, the infosec team has this foundation to go off of; they can then know what frameworks and policies are needed to effectively secure themselves. Though at times there could be tensions within the triad that can restrict one another, this will ultimately help determine what priorities to start focusing on.</p>
      <h2>Why is the CIA triad important?</h2>
      <p>The CIA triad allows any team to look at something with a simple-to-use mental checklist to evaluate what they have compared to what is out there in the market or what they plan on developing in-house. This checklist will allow anyone to look at what matters most: the validity of the company compared to the most cost-effective option. This can be done by looking at the triad and asking questions like: Will this platform allow our data/assets to be more secure? Can we rely on this service to ensure data integrity? Will upgrading our infrastructure make data more accessible?</p>
      <p>
        The security team's primary responsibility is to evaluate the business needs to effectively mitigate the risk of what the bad actors (black hat) are trying to do. Doing this helps them do their secondary responsibility of making the company money. This could be accomplished by knowing the triad and evaluating what matters most for the company. If their company deals in healthcare, they may need to comply with
        <a href="https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html" target="_blank">HIPAA</a>.
        However, looking at an e-commerce company focusing on the same level of security may be detrimental for them since they would care more about ensuring that they follow the
        <a href="https://www.pcisecuritystandards.org/standards/" target="_blank">PCI DSS</a>.
        Also, if looking at the level of complexity of the types of hardware and software needed is different. So being mindful about the triad regarding hardware and software is necessary to avoid wasting company resources.
      </p>
      <h2>Example of the CIA triad</h2>
      <img src="/stool.jpg" alt="person on a stool"/>
      <p>Photo by
        <a href="https://unsplash.com/@ecemwashere?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank">ecemwashere</a>
        on
        <a href="https://unsplash.com/photos/grayscale-photo-of-man-in-black-jacket-sitting-on-chair-TWr4iGjTlas?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank">Unsplash</a>
      </p>
      <p>When looking at these concepts, imagine a three-legged stool. If it only has two legs, then it isn't a fully functional product. If the legs aren't the same height, whoever sits on it will have to be mindful of the shorter leg(s) to constantly compensate when sitting. Finally, with three uniform legs, you still need to be mindful of who the intended user(s) of the stool is for because it could still be unsuitable due to its height.</p>
      <p>Let's now look at an example of how the healthcare industry and e-commerce companies are in mind.</p>
      <h4>Healthcare industry</h4>
      <p>Think about a situation where someone needs medication:</p>
      <ul>
        <li>When contacting the doctor, they want <b>confidentiality</b> of the conversation. The security team wants authorized users to use two-factor authentication: something you know [i.e. password], something you have [i.e. smart card], and something about you [i.e. fingerprint].</li>
        <li>Retrieving medication requires <b>integrity</b>, so there is no doubt that the prescription is unaltered.</li>
        <li>The <b>availability</b> log-on to get the medication prescribed, ordered, and retrieved is essential.</li>
      </ul>
      <h4>E-Commerce</h4>
      <p>Let's imagine someone is creating an e-commerce website:</p>
      <ul>
        <li>Customer data is the simplest idea to highlight the need for <b>confidentiality</b>. To keep their trade secrets and other data from being leaked.</li>
        <li>When thinking of <b>integrity</b> they want to make sure the custom product is tailored correctly. Also, internally, ensuring the availability of said item to be actually in stock.</li>
        <li>The need for <b>availability</b> means that customers can log into the website reliably. Internally, consider that third-party services (i.e. payment gateways, APIs) should have both high availability and fallback mechanisms for critical third-party integrations.</li>
      </ul>
      <p>
        These are sample examples of how the triad can be practically applied. There are several more for each leg, and if you have specific needs, you can contact us 
        <a href="/Contact">here</a>.
      </p>
    `,
    author: "Cory DeMar", // Add author
  },
  {
    id: 2,
    title: "CIS Critical Security Controls v8",
    slug: "cis-critical-security-controls-v8",
    date: "2024-02-14",
    excerpt:
      "Explore the CIS v8 framework—a set of 18 prioritized security controls with 153 sub-controls—built on five design principles that make it data-driven, measurable, and practical. Learn how the three Implementation Groups (IG1–IG3) scale from basic to advanced security needs, helping organizations build a fortress of defense that grows stronger over time.",
    image: "Padlock_and_chain.jpg",
    content: `
      <p>
        Photo by
        <a href="https://unsplash.com/@josenothose?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"target="_blank">Jose Fontano</a>
        on
        <a href="https://unsplash.com/photos/macro-shot-of-stainless-steel-padlock-pZld9PiPDno?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"target="_blank">Unsplash</a>
      </p>
      <p>
        The
        <a href="https://www.cisecurity.org/controls/v8" target="_blank" rel="noopener noreferrer">Center for Internet Security&reg; (CIS)</a>
        was established in 2013 by a team of experts from various backgrounds and positions to create, adopt, and support the CIS Controls. These experts not only discuss what to add and exclude from the previous version but also use data to substantiate their claims via a platform called the
        <a href="https://www.cisecurity.org/insights/white-papers/cis-community-defense-model" target="_blank"rel="noopener noreferrer">Community Defense Model (CDM)</a>.
        However, before obtaining this data, they initially used a standard list of publicly known attacks as a simple and informal test to evaluate the usefulness of specific recommendations.
      </p>
      <p>When creating this version of the framework, the team of experts wanted to establish a strong foundation based on a set of design principles. These principles provide the experts with a unified focus to deliver the best possible framework for us to implement in our security. The principles used by the team are as follows:</p>
      <ol>
        <li><b>Offense Informs Defense</b>: This principle leads the team to prioritize controls based on the data showing how attackers are currently behaving.</li>
        <li><b>Focus</b>: The team focuses on identifying critical attacks and helps us avoid unnecessary tasks.</li>
        <li><b>Feasible</b>: The team ensures that the safeguards suggested are specific and practical to implement.</li>
        <li><b>Measurable</b>: This principle ensures that the safeguards are clearly defined and easy to understand.</li>
        <li><b>Align</b>: The controls and safeguards suggested align with other governance, regulatory, and process management schemes, frameworks, and structures.</li>
      </ol>
      <p>These principles are very useful for anyone who wants to start implementing security measures. Other frameworks may be more flexible to accommodate different company needs, but they lack the focus that these principles provide. Once you have established this focus and put measurable defenses in place, you can move on to other frameworks such as NIST, CSA, SAFECode, OWASP, HIPAA, SOC, PCI-DSS, and GDPR to further enhance your security.</p>
      <p>The CIS Critical Security Controls v8 framework comprises 18 controls with 153 sub-controls. Additionally, there are three Implementation Groups that provide safeguards to protect an organization’s digital landscape.</p>
      <h4>Implementation Group 1 (IG1)</h4>
      <p>IG1 is designed for small to medium-sized companies, including those that use commercial off-the-shelf (COTS) hardware and software. It has only 56 sub-controls and is suitable for companies that lack technical personnel. IG1 is an ideal starting point for building a strong security foundation. It can also be useful for companies that do not hold critical data which could lead to a loss of trust if a breach occurs.</p>
      <h4>Implementation Group 2 (IG2)</h4>
      <p>IG2 uses all 56 sub-controls from IG1 and adds 74 more. Companies that have either implemented all of IG1’s controls or have sensitive client or enterprise information that can still withstand short interruptions of service should start with IG2. Additionally, companies that have a major concern about losing public confidence due to a breach should also consider IG2. Certain safeguards in IG2 may require enterprise-grade technology and specialized expertise to configure and install.</p>
      <h4>Implementation Group 3 (IG3)</h4>
      <p>IG3 is for companies that have outgrown IG2. These companies may have assets and data containing sensitive information or functions that are subject to regulatory and compliance oversight and must address the availability of services, and the confidentiality and integrity of sensitive data. Successful attacks on such companies can cause significant harm to the public welfare. IG3 includes all the sub-controls of IG1 and IG2, along with 23 additional controls.</p>
      <p>The CIS Critical Security Controls v8 framework is not a definitive endpoint but a strategic launchpad that helps fortify digital landscapes. It emphasizes the importance of understanding, prioritizing, and implementing security measures that align with evolving threat landscapes. Security is not merely a checklist; it requires an ongoing commitment to protecting the integrity and confidentiality of data and assets. As we navigate the complexities of the digital realm, the CIS Controls will guide us in establishing a resilient defense that adapts and grows alongside dynamic cybersecurity challenges.</p>
    `,
    author: "Cory DeMar",
  },
  {
    id: 3,
    title:
      "Information Security Policy: With open source document available for use",
    slug: "information-security-policy",
    date: "2024-06-09",
    excerpt:
      "I’ll explain what an Information Security Policy (ISP) is, why every company—especially startups and small businesses—needs one, and how you can get one up and running in minutes. A formal ISP safeguards confidentiality, integrity, and availability of your data, ensures compliance, and builds trust with customers and partners. Plus, I’ve included an open‑source template to get you started fast.",
    image: "wax_seal.jpg",
    content: `
      <p>Photo by
        <a href="https://unsplash.com/@toyamakanna?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"target="_blank">戸山 神奈</a>
        on
        <a href="https://unsplash.com/photos/white-envelope-with-brown-stamp-j0VL_haSyhM?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"target="_blank">Unsplash</a>
      </p>
      <p>After talking to a variety of startups and small companies, I have noticed that not many companies have an Information Security Policy (ISP) in place. I hear some say that they cannot afford one. Some say that they do not need one since they are just starting. And some are just confused about what it is besides being a confusing document.</p>
      <p>In this blog, I will tell you what an ISP is, why it is important, and how one can be implemented in minutes.</p>
      <h2>WHAT</h2>
      <p>The purpose of an ISP is to establish a formal set of rules and regulations to standardize the IT and cybersecurity position within an organization. This is used for a variety of purposes, but will most often be used to:</p>
      <ul>
        <li>Demonstrate that risks are controlled and managed</li>
        <li>Meet compliance obligations</li>
        <li>Measure quality and capabilities of controls and staff</li>
        <li>Mitigate liabilities in the event of a breach</li>
      </ul>
      <p>
        Another way of thinking about this is to formalize rules to ensure that the company has a series of controls around the three principles of information security: confidentiality, integrity, and availability. If you are interested in learning more, look at this
        <a href="/Blog/cia-triad">blog post</a>.
      </p>
      <h2>WHY</h2>
      <p>An ISP is essential for any organization as it offers a comprehensive approach to understanding and implementing security measures, thereby ensuring a robust cybersecurity stance. Following compliance regulations, an ISP reduces the risk of data breaches where malicious actors could steal private information. Notably, around 53% of data breaches are linked directly or indirectly to third parties, underscoring the importance of an ISP in detailing what information should be shared with external entities. The policy helps identify, assess, and mitigate security risks, protecting valuable information assets from cyber threats, and also ensures legal and regulatory compliance, preventing potential fines and legal issues. Moreover, predefined procedures for incident response enhance business continuity during security incidents. An effective ISP builds trust with customers, partners, and stakeholders by demonstrating the organization's commitment to safeguarding information, which is crucial for maintaining credibility and fostering strong business relationships.</p>
      <h2>HOW</h2>
      <p>
        I have worked on creating a basic template for you
        <a href="https://docs.google.com/document/d/1aRzu4qbiEkuKjqsiQhHBxn2RncHEf_5O3fjrNEcgrg0/edit?usp=sharing"target="_blank">here</a>.
        Customize it to your organization's needs and delete all introductory or example text. Convert all remaining text to black before distribution. If you need assistance,
        <a href="/contact">contact us</a>
        for more information.</p>
      <p>I only ask if you could at least let me know through an email so that I can know that this document has been helpful to others. Or share this on LinkedIn so that others can learn about what an ISP is and be able to use it for their organization.</p>
    `,
    author: "Cory DeMar",
  },
  {
    id: 4,
    title: "Python: Great programming language to learn",
    slug: "python-great-programming-language-to-learn",
    date: "2025-02-23",
    excerpt:
      "As someone who uses Python daily, I love how it turns 30‑minute tasks into seconds, thanks to clean syntax and powerful libraries like NumPy, pandas, datetime, and boto3. In this post I share how I write scripts to automate mundane tasks—and hint at a follow‑up detailing my AWS cloud‑security tool that ensures NIST, ISO, and OWASP compliance.",
    image: "python.jpg",
    content: `
      <p>Photo by
        <a href="https://unsplash.com/@brechtcorbeel?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank">Brecht Corbeel</a>
        on
        <a href="https://unsplash.com/photos/a-purple-and-black-background-with-a-purple-and-black-logo-QUwM2LDVs3A?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank">Unsplash</a>
      </p>
      <p>When thinking about Python, what do you think of?</p>
      <p>Do you think about the
        <a href="https://en.wikipedia.org/wiki/Pythonidae" target="_blank">animal</a>?
        Well, I think about an amazing
        <a href="https://en.wikipedia.org/wiki/Python_(programming_language)" target="_blank">programming language</a>
        that is really versatile in what it can do.
      </p>
      <p>I think about Python not only as a scripting language but even as a toolkit for a cybersecurity professional.</p>
      <h2>Programming</h2>
      <p>If this is your first language you are learning, I would call you lucky as this is a really simple language to learn, just like the game Baduk, but can turn really complicated really fast.</p>
      <p>Why I call it simple is because unlike other languages (C, Java, JavaScript, Bash), you don't have to fight syntax. In comparison, JavaScript and Bash are more in the medium scale, while C and Java are heavy syntax.</p>
      <p>I also believe that when reading Python it is much cleaner to write, read, and understand, both as the developer writing it and future developers who will need to understand what was written.</p>
      <h2>Scripting</h2>
      <p>How I mainly use Python is in this format currently.</p>
      <p>I have been helping my team create scripts to do mundane tasks from taking 30 min or more to mere seconds.</p>
      <p>Like I stated above, a Bash script, though more in the medium scale, could take nearly 100 lines to execute something that could be about 20 lines in Python. However, it is still possible, like in my case, where I am writing 100+ lines of code to execute something mainly because I am still trying to think in the mindset of a programmer and write clean code.</p>
      <p>
        It is also a great tool to use because of the vast amount of libraries that make almost any task possible. I frequently use:
        <a href="https://numpy.org/" target="_blank">NumPy</a>,
        <a href="https://pandas.pydata.org/" target="_blank">Pandas</a>,
        <a href="https://docs.python.org/3/library/datetime.html" target="_blank">datetime</a>,
        <a href="https://boto3.amazonaws.com/v1/documentation/api/latest/index.html" target="_blank">boto3</a>.
      </p>
      <h2>Cybersecurity</h2>
      <p>I haven't really used Python in this aspect of my career yet. There are many pre-written codes available through the cybersecurity community to analyze any cybersecurity issues you are dealing with if it is too challenging to write your own for the first time. </p>
      <p>Since I have been really interested in cloud security lately, I've been working on a program that does a lot of security checks within AWS to validate that my AWS account is NIST and ISO compliant.</p>
      <p>Once I feel I have enough completed, I will create a different blog post explaining how it works and how it complies with both NIST, ISO, and OWASP top 10 compliant.</p>
    `,
    author: "Cory DeMar",
  },
  {
    id: 5,
    title: "Meet our lead Developer: The Essential Guide to Cory",
    slug: "meet-your-developer-cory",
    date: "2025-07-04",
    excerpt:
      "Discover Cory, a full-stack developer with a passion for cybersecurity and a unique communication-first approach to building solutions.",
    image: "meet_your_dev.jpg",
    content: `
      <h2>Hello, Everyone, I'm Cory.</h2>
      <p>I've been doing development since I first discovered my interest in it during community college, where I took classes in Python and Java. When I transferred to university, I expanded my knowledge by taking additional cources in Java, Python, C, and R.</p>
      <p>However, after graduating from university, I found myself more drawn to Python and web development (HTML, CSS, JavaScript). I'm also currently learning Lua since I do most of my programming using Neovim.</p>
      <p>Besides being a developer, I'm really interested in cybersecurity and cloud computing, specifically within AWS and Azure. I'm particularly drawn to the <strong>GRC (Governance, Risk, and Compliance)</strong> space, and I currently help companies with their Blue team security operations.</p>
      <p>For those of you who know me and my educational background, I have a BA in Communication Studies, so you might wonder why I'm now an engineer. The reason is simple: I love the ability to talk with people and not just understand what they want fixed, but to really get to know their business. My background in communications allows me to truly deliver the end product that you need.</p>
      <hr />
      <h2>Quick Developer Facts:</h2>
      <ul>
        <li><strong>Years of Experience:</strong> Programming since early 2017 (8+ years)</li>
        <li><strong>Primary Languages:</strong> Python, JavaScript, HTML/CSS</li>
        <li><strong>Frameworks:</strong> React</li>
        <li><strong>Cloud Platforms:</strong> AWS, Azure</li>
        <li><strong>Favorite Tools:</strong> Neovim, WezTerm, Mac, Git</li>
      </ul>

      <h2>What This Means for You:</h2>
      <ul>
        <li><strong>Communication-First Approach:</strong> I translate technical solutions into business results.</li>
        <li><strong>Full-Stack Capability:</strong> From React front-ends to Python back-ends and cloud architecture.</li>
        <li><strong>Security-Minded:</strong> Every solution is built with cybersecurity best practices and GRC principles.</li>
      </ul>

      <h2>Coming Up Next:</h2>
      <ul>
        <li><strong>Tutorial:</strong> "Setting Up Your First AWS Instance in 5 Minutes"</li>
        <li><strong>Tip:</strong> "3 Python Security Scripts Every Business Should Know"</li>
        <li><strong>Security Brief:</strong> "GRC Basics: Why Compliance Matters for Your Startup"</li>
      </ul>
    `,
    author: "Cory DeMar", // Add author
  },
];
