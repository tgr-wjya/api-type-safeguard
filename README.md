# WEEK 2: API TYPE-SAFE GUARD

# MONTH 1: JAVASCRIPT & TYPESCRIPT

# DAY 8 - 10 (16 - 19 NOVEMBER 2025)

## BUILT

Built a TypeScript's Interface using **JSON API Spotify** to map out the entire data structure so my non-existent team could use it.

## STRUGGLE

1. At first, I was really baffled at how interface works because if you were just defining the shape, then how could TypeScript understand what and which you mean?
2. Then it hit me, since its just defining the shape, we can worry about testing it later and actually testing it was very easy.
3. I didn't struggle that much besides trying to comprehend which is so fucking hard at first but thankfully I'm used to seeing a messy JSON.
4. No logic involve besides testing the interface with dummy data, so beside what I listed here, I didn't struggle that much.
5. The rest was just logical understanding and its not that hard to deduce.

## REALIZATION

1. I'm overthinking about TypeScript's Interface...
2. At first, I think you'll have to match the nested JSON or something but turns out you can just define what you need and use.
3. Also, TypeScript is all about the shape, it's your shipping manifest after all.
4. After realizing it was this easy, I think I'll be using it everywhere.
5. It's basically so easy to do interface, now.

## DESIGN & FLOW

- I'm considering of abandoning this header because I don't know, these past 4 project and I haven't designed or think of the flow.
- But, later down the line I'd probably be using this again.

## TIME

According to [WakaTime](https://wakatime.com/), I've spent **4 hours 25 mins**.

## NEXT PROJECT

Production-Ready Expense Tracker REST API

## HONORARY MENTION

- Should we also abandon this header and only use it when there's someone/something worth mentioning? I do have one for this time, though
- shutout to **[League Of Legends: Wild Rift](https://wildrift.leagueoflegends.com/en-gb/)** for motivating me throughout the day and give me something to do even when it isn't productive.
- I'm officially back playing LoL, can't believe it.

## KEY TAKEAWAYS

- You only need to **care about the shape for your interface**.
- Do not make a mistake of defining the entirety of JSON API response to only using few of it.
- You should only define what you need.
- `Interface` is easy, I really mean it. Probably need some more exercise to make me more fluent!
- Node or in this case [Bun](https://bun.com/) has a depth limit to how deep you could go displaying the output.
- If you want to avoid getting this `[Object ...], [Object ...]` then its best to remove the limit depth using `depth`
  - ```typescript
    console.dir(project, { depth: null });
    ```
- Those would remove the limit so your output will show no matter how deep it goes.
- You could define an interface as both an array and object but I didn't really touch on that because of YAGNI and I don't need it anyway.
- I think that's it? Not much.

---

<div align=center>

_Tegar Wijaya Kusuma - Backend Engineer_

**[My Profile](https://github.com/tgr-wjya)** | **[My Website](https://tgr-wjya.github.io/)**

_16 - 19 November 2025_

_My Journey To Mastering JavaScript/TypeScript_

**[<- Previous: Weather API CLI](https://github.com/tgr-wjya/weather-cli)** | **[Next: Expense Tracker REST API ->]()**

// TODO: Remind me to update the link we work on the project.

</div>
