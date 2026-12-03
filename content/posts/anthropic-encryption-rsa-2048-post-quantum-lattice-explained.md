---
title: "Anthropic Encryption Breakthrough Explained: Was RSA-2048 Cracked, What the Lattice Papers Found and Why Experts Say Don't Panic"
metaTitle: "Anthropic Encryption Breakthrough: Was RSA-2048 Cracked?"
description: "The Anthropic encryption news explained: RSA-2048 was not cracked, what the four lattice papers found about ML-KEM and ML-DSA, and what experts advise."
slug: anthropic-encryption-rsa-2048-post-quantum-lattice-explained
date: 2026-12-03T05:54:00Z
category: technology
focusKeyword: "Anthropic encryption"
keywords:
  - Anthropic encryption
  - RSA 2048 cracked
  - Anthropic post-quantum encryption
  - ML-KEM ML-DSA lattice attack
  - Cryptography Incident Review Group
  - is my bank encryption safe
  - Scott Aaronson Anthropic
  - Elon Musk RSA rumor
tags: [anthropic, encryption, cryptography, rsa-2048, post-quantum, lattice, ml-kem, cybersecurity, ai]
imageAlt: "Graphic with the headline Anthropic Encryption Scare Explained and a pulse line, illustrating the November 30, 2026 post-quantum lattice cryptography findings"
imageCredit: "Graphic: TrendPulse Daily (original artwork)"
coverLabel: "Technology · Cybersecurity"
coverTitle: "Anthropic Encryption Scare: What Was Actually Broken"
faq:
  - q: "Did Anthropic crack RSA-2048?"
    a: "No. Reuters' sources said the announcement was unrelated to RSA-2048, and the four papers Anthropic published on November 30, 2026 cover lattice cryptography, not RSA. Germany's cybersecurity agency examined a separate RSA-2048 rumor that the Guardian described as based on unverified claims."
  - q: "What did Anthropic actually announce?"
    a: "Anthropic published four theoretical papers on lattice cryptography that it said were found using unreleased Claude models. One describes a quantum algorithm that attacks the math behind the ML-KEM and ML-DSA post-quantum standards faster than known methods, but only at key sizes much larger than anyone uses."
  - q: "Is my online banking or messaging encryption still safe?"
    a: "Yes, according to Anthropic and outside experts. Anthropic said the results do not have practical, real-world consequences for today's security systems, and a Bishop Fox security expert told the Guardian that average people do not need to worry about this right now."
  - q: "What is the Cryptography Incident Review Group?"
    a: "It is a newly formed group of 21 cryptographers from MIT, Stanford and other institutions. It reviewed Anthropic's findings, called the attack's scale 'galactic,' and advised organizations to keep migrating to post-quantum encryption while combining schemes built on different math."
  - q: "Should companies stop moving to post-quantum encryption?"
    a: "No. The Cryptography Incident Review Group said to keep migrating, because waiting would leave systems on algorithms that quantum computers could break with far fewer resources than the new attack needs. UC San Diego's Daniele Micciancio said people should not panic or delay upgrading."
sources:
  - title: "Reuters: Anthropic says mathematical find raises questions about some forms of post-quantum encryption"
    url: "https://www.reuters.com/technology/anthropic-plans-announcement-around-security-post-quantum-encryption-sources-say-2026-11-30/"
  - title: "AP News: Anthropic says its AI models found a way to crack encryption"
    url: "https://apnews.com/article/anthropic-encryption-cryptography-lattice-88c9148acb39fb23fc344f0f53cd1596"
  - title: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption"
    url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
  - title: "The Guardian: What is Anthropic's encryption breakthrough and how will it affect data security?"
    url: "https://www.theguardian.com/technology/2026/nov/30/anthropic-encryption-algorithm-data-security-post-quantum-cryptography-claude-explainer"
  - title: "The Guardian: Anthropic announced its AI had cracked encryption. Here's why not to panic"
    url: "https://www.theguardian.com/technology/2026/dec/02/anthropic-encryption-ai"
  - title: "Cryptography Incident Review Group: Statement 1"
    url: "https://cirg.org/statements/1/"
---

> **The short version:** The Anthropic encryption news is not what the rumors said. RSA-2048, the encryption behind much of online banking, was not cracked. Anthropic published four theoretical papers showing a new quantum attack on the lattice math behind two newer post-quantum standards, and both Anthropic and independent cryptographers say it has no practical effect on today's security.

The Anthropic encryption story went from rumor to market mover in about a week. Talk that a frontier AI lab had broken RSA-2048 spread across social media, Elon Musk amplified it, cybersecurity stocks jumped, and Germany's cybersecurity agency began looking into the claim. Then, on Monday, November 30, 2026, Anthropic published its actual findings. They were about something else entirely: the lattice-based "post-quantum" encryption that governments and tech companies are moving to precisely because RSA is expected to fall to quantum computers one day.

Here is what happened, what the papers do and do not show, what the experts reviewing them said, and what, if anything, you need to do.

## Was RSA-2048 cracked? No

Search interest in "RSA 2048" spiked because of a rumor, not a result. According to [Fortune](https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/), Musk replied on Sunday, November 29, to an X post claiming a frontier AI lab may have cracked 2048-bit RSA. Reuters' sources later said the forthcoming announcement was unrelated to RSA-2048, and UCL computer science professor Steven Murdoch told Reuters, "It's currently looking like the result is not about RSA."

The Guardian reported that Germany's cybersecurity agency was investigating whether RSA-2048 had been broken, but described that as separate from Anthropic's work and "based on unverified claims."

RSA works by multiplying two huge prime numbers. Anyone can use the public key to encrypt, but only the holder of the original primes can decrypt. On ordinary computers, finding those primes for a standard key would take millions of years, [the Guardian explains](https://www.theguardian.com/technology/2026/nov/30/anthropic-encryption-algorithm-data-security-post-quantum-cryptography-claude-explainer). The known weak spot is a large future quantum computer running Shor's algorithm, which could crack RSA in minutes to hours. No such machine exists today.

## What Anthropic actually announced

Anthropic released four theoretical papers on lattice cryptography, which [AP](https://apnews.com/article/anthropic-encryption-cryptography-lattice-88c9148acb39fb23fc344f0f53cd1596) reports the company described as "a method of protecting data with extremely complex encryption." Anthropic said the papers were found using unreleased Claude models.

The key points, drawn from AP, Fortune and Reuters:

- **The target is lattice math, not RSA.** Lattices underpin ML-KEM and ML-DSA, two post-quantum standards the US finalized in 2024 to protect data from future quantum computers.
- **One paper describes a quantum attack.** It attacks the problems behind both standards faster than previously known methods, but only at key sizes much larger than anyone uses.
- **It fails at real key sizes.** "For real-world key sizes, the method is still dramatically slower than the methods that already exist," Anthropic wrote. The company said it "tested whether it could be extended to pose a practical threat to widely deployed security schemes" and concluded "it could not."
- **No practical impact today.** "The results do not have practical, real-world consequences for today's security systems," the company said.
- **A long-term warning.** Anthropic said the results "lower our long-term confidence in structured lattices" and called them "a limited signal that weaknesses in structured lattices could be found in the future." Reuters summarized it as lowered "long-term confidence" in two major post-quantum standards.

The other three papers, Fortune notes, actually make the less structured kind of lattice look sturdier. Anthropic has published on this before: in July it wrote that Claude found mathematical flaws in cryptographic algorithms, according to AP.

### RSA vs. ML-KEM at a glance

| | RSA-2048 | ML-KEM and ML-DSA |
| --- | --- | --- |
| Based on | Factoring huge numbers | Structured lattices (grids in hundreds of dimensions) |
| Main future threat | Quantum computers running Shor's algorithm | Possible future lattice attacks |
| Affected by Anthropic's papers? | No | Theoretically, at unused key sizes |
| Status | Deprecated by NIST after 2030, disallowed after 2035 | The replacements organizations are migrating to now |

The NIST timeline above comes from its final transition plan published in October, as cited by Fortune.

## What independent cryptographers said

A newly formed body called the Cryptography Incident Review Group (CIRG), made up of 21 cryptographers from MIT, Stanford and other institutions, reviewed the findings. In its [statement](https://cirg.org/statements/1/), as reported by Fortune, it said Anthropic first shared its results with some members on November 16, and that applied to the NIST standards the attack needs "vastly more computation than the best previously known attacks," which were already far out of reach.

"The scale of the new attack is galactic," the group said, adding that it would also need large-scale quantum computers. Reuters reported that CIRG called the findings a possible first step toward finding actual weaknesses, and Fortune quoted it as saying, "It is reasonable to expect that the attack will be improved in the near future."

Other expert reactions:

- **Scott Aaronson**, University of Texas, called it "a major development in cryptanalysis, but not an imminent danger to current encryption," citing four reasons: it needs a quantum computer, the constants are huge, the cost grows exponentially with the lattice's rank, and these systems "apparently aren't used in isolation."
- **Nadim Kobeissi**, an applied cryptography researcher who reviewed the findings early, called it a "deeply remarkable cryptographic result" that "seems to have been entirely discovered by prompting Claude," per AP.
- **Daniele Micciancio**, UC San Diego, told Al Jazeera "people should not panic or delay upgrading their systems."
- **Chris Peikert**, University of Michigan: "These AI models are extremely capable. They're making amazing mathematical discoveries."
- **Steven Murdoch**, UCL, warned Reuters that if lattice-based algorithms proved insecure, there is "no obvious replacement."

## The criticism: a week of rumors

Not everyone was impressed with how the news came out. Ben Recht, who writes the arg min newsletter, wrote that "Anthropic ran a scare campaign around four useless crypto theory papers" and that "there was absolutely no need to embargo these results," Fortune reported.

The rumor mill had been running since at least November 25, when Aaronson wrote that he was "virtually certain, from multiple reliable sources," that AI labs were "sitting on one or more bombshells" in cryptography. The next day, the Bank of England's Financial Stability Report warned that frontier AI could be used to "exploit cryptographic vulnerabilities." CIRG had also posted a placeholder link for a "forthcoming statement," which AP said helped fuel speculation. Aaronson later wrote that labs should either disclose right away or keep a finding among a few sworn experts, rather than let it become "an open secret in a whole research community for weeks."

The market reacted to the noise. By Monday's close, Palo Alto Networks was up 10.1%, Cloudflare up 11.8%, and Anthropic closed up 15.86% at $106.45, its highest close since its November 19 Nasdaq debut, according to Fortune. (Fortune notes other news also helped, including a CrowdStrike revenue milestone.) For more on how AI is reshaping tech, see our [Steam AI games report](/blog/steam-ai-games-valve-clones-extortion-next-fest).

## Does this affect your data? What to do now

For everyday users, the honest answer is no. "For the average person right now, does this affect anything? No," Thomas Wilson, senior red team operator at Bishop Fox, told [the Guardian](https://www.theguardian.com/technology/2026/dec/02/anthropic-encryption-ai). "You don't have to worry about a quantum computer attacking your traffic or your data at this exact moment."

The encryption protecting your bank, messages and logins is unchanged. The real risks remain the familiar ones, like phishing. Wilson's advice is that "traditional wisdom is really all that still applies":

1. **Turn on two-factor authentication** wherever it is offered.
2. **Use passkeys** when sites support them.
3. **Use a password manager** to keep passwords unique and strong.

For organizations, CIRG's guidance amounts to more insurance, per Fortune:

- Keep migrating to post-quantum encryption; waiting leaves you on systems quantum computers could break with far fewer resources than this attack needs.
- Use the highest security level each application supports.
- Combine schemes built on different math (hybrid designs).
- Build systems that can swap algorithms quickly.
- CIRG also asked NIST to standardize more public-key systems "based on diverse designs, even at some cost in efficiency."

## What to watch next

- **Follow-up attacks.** CIRG expects the method to be improved. The key question is whether improvements cut the cost of breaking real ML-KEM and ML-DSA keys.
- **NIST's response.** Watch for any move to add more diverse post-quantum algorithms, as CIRG requested.
- **OpenAI's related claim.** CIRG also pointed to recent classical attacks on structured lattices built on OpenAI's claimed refutation of the Exponential Time Hypothesis, announced October 26 and still under independent review.
- **Anthropic's next model.** CEO Dario Amodei said the company delayed pretraining of its next model by at least six weeks, from November to January, to improve security and alignment, adding the delay "was not due to any safety or security incidents."

Browse more stories in our [technology section](/category/technology) or learn [about TrendPulse Daily](/about).

*Reporting current as of December 3, 2026, 05:54 UTC.*
