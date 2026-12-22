---
title: The answer was always 42
date: 2026-12-22
slug: asking-the-right-question
readingTime: 6 min
tags: [Artificial Intelligence, Software, Product]
---

If you're even a little bit geeky, you already know where this is going. Yes, it's *The Hitchhiker's Guide to the Galaxy*, and yes, using 42 to talk about asking the right questions is a huge cliché by now.

> [!NOTE] never read it?
>
> A supercomputer called Deep Thought spends seven and a half million years working out the answer to life, the universe and everything, and comes back with 42. Just 42. It makes no sense to anyone, and the computer says that's because nobody really knew what the question was.

I'm using it anyway, because I feel like that's exactly what we're going through as developers right now, every time we work with an agent. We got the machine that gives us answers, and it doesn't even take millions of years (unless you left [ultracode](#ultracode) on). Now we have to figure out what to ask it.

### Everything is doable now

Pretty much everything that is technically possible in software can be done today.

And it's not just developers doing it. People who work in tech but don't write code, like designers, product managers or support, are already shipping things on their own instead of waiting for someone to pick up their ticket. Even your neighbor is asking Claude to build an app for his teenage kid's soccer team.

And his app will probably turn out fine, because he's at every game and knows exactly what the team needs. He already has the question. When you're building for other people, you don't get that for free, and being able to build anything just makes it easier to build the wrong thing.

Say I'm working on software for vet clinics, and someone asks me to add a chat between the clinic and the pet owners. A year or two ago, that was an absurd amount of work, and a lot of the time it just wasn't an option. Most of that work was in things like these:

> [!ASK] What if someone's Wi-Fi drops?
>
> Then you need to notice the connection died, reconnect, and fetch everything they missed in between.

> [!ASK] What if they hit send while it's reconnecting?
>
> Then you need to show the message right away, queue it and retry. And every message needs its own ID, so the retry doesn't send it twice.

> [!ASK] What if two people are connected to different servers?
>
> Then you need something like Redis pub/sub to pass messages between them, and one place that decides the order.

> [!ASK] What if they have it open on their phone and their laptop?
>
> Then you need unread counts and read receipts in sync everywhere.

Back then, each one of those would have cost me days, and I'd probably only find out about the next one once it broke. Now I can get through the whole list in an afternoon. What used to be the entire project is now just the first day.

When building took that long, there was another list you had to get right before writing any code:

- Do pet owners want to chat, or do they just want to know if the test results are ready?
- What do they expect when their dog is sick at 11pm and nobody replies?
- Does anyone at the clinic have time to answer between appointments?
- Would anyone miss it if we took it out?

That's why we wrote requirements and specs. Finding out you were wrong halfway through was too expensive, so you tried to answer everything upfront and iterated on the document instead of the code. It was a good way of doing it. But those are guesses until someone uses the thing, and nobody got to use it until the very end.

```timeline
before: requirements, spec, design, build, test, *release
now: ask, build, *try, ask, build, *try, ask, build, *try
someone actually uses it
```

The [Agile Manifesto](https://agilemanifesto.org/) was already asking for "working software over comprehensive documentation" and "responding to change over following a plan" back in 2001. The idea was right, but building was still slow, so agile felt slow too.

I feel like the ask, build, try loop we're in now is what they were talking about back in the day: short cycles, feedback from real users, and then you go again. The difference is that now we have the capacity to actually deliver it.

So I can put a small version of that chat in front of one clinic, see how they use it, listen to what they say, and come back with a better one the next day. If it was the wrong idea, I throw it away and I barely lost anything. Each cycle gets me closer to the right question, and sometimes building it is how you ask it.

So having the solution ready is not the problem anymore. The problem is whether we should do it at all, and if we should, how people want to interact with it and how we make that experience really good.

42 is a nonsense answer. The computer did all the work, it's completely sure about the result, and nobody can do anything with it. I feel like we're in a loop asking agents that same kind of question. We ask for something we want, and we get what's probably the correct solution for it. It runs, the tests pass, and it can still be a 42, because what we want is not always what we should deliver, or what the user wants, or what makes the software good.

So we ask again, and again. Anyone can run that loop now. The best skill you can have is needing fewer cycles to get out of it, and for that you have to understand what good software feels like for the person using it.

### Software will be cheap

Some people will get into it, but I think most will never build software, and they won't need to. They won't even think about it as software. They'll have a personal agent, like [if Claude and Jarvis had a son](https://openai.com/index/meet-skydive/), and it will just handle whatever they need without them having to dabble in the solution.

So what happens to software companies? I think they'll have to go very specific and very vertical.

```reach
vets, lawyers, gyms, restaurants
horizontal: to-do list, form builder
vertical: appointments, vaccines, prescriptions, test results
```

If anyone can build their own version of your software, your job is to make it so good that doing that would be a waste of their time. People will pick yours because they can feel that someone put their whole life into that one specific thing and polished it for them. And even then, agents will probably be the main users of your software.

### So, what's left for us?

The question.

I think that's going to be the top skill for a developer. Anyone can ask an agent for software and get something that works. The difference is that someone who thinks deeply about software understands how users think, and how to architect a solution that fits what they need. That's what gets them there in fewer cycles.

And yes, users are the ones who actually know what they want, so in theory they could just build it themselves. Some people will, like your neighbor with the soccer team. But anyone can cook at home too, and restaurants are still full. Being able to make something doesn't mean you want to make it every time, and sometimes you just want it from someone who's really good at it.

Great developers have a feeling for what people need. Someone asks them for a chat, and they can already tell that people just want to know if the test results are ready. It's a mix of intuition, taste and experience. They've built and used so much software over the years that they just know what a good one feels like. You can't put that in a manual, and it's probably what will make them stand out.

Being a developer was always about creating things. Coming up with new ideas, building them, and turning them into a product that people want to use. Writing the code just took so much of our time that it was easy to forget. Now that it doesn't, that side of the job is much more apparent than before, and much more required too.

Anyway, I asked my agent for a good way to end this post. It said 42.
