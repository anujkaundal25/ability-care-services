// Care pages: /services/home-health, /services/companion-services, ...
// Each one is made from this list by app/services/[care]/page.jsx

import { TbBrain, TbCar, TbHeartHandshake, TbStethoscope, TbWashMachine } from "react-icons/tb";

export const carePages = [
  {
    slug: "home-health",
    title: "Home Health",
    Icon: TbStethoscope,
    summary: "Health care professionals who see to complex medical needs at home.",
    photo: { src: "/home/hero/3.webp", alt: "Nurse hugging a smiling senior woman in a wheelchair", x: -150 },
    intro: "We have home health care professionals who can see to the complex medical needs of our clients at home.",
    text: [
      "If they develop wounds, injuries, and various other medical issues that only health care specialists are able to handle, then we’ve got just the team to send in for their care.",
      "The comprehensive delivery of health care services at home is absolutely essential for the physically and health challenged members of your family. We plan and implement personalized care plans that address all of our patients’ medical needs in the best possible way.",
    ],
    listTitle: "What our team handles",
    list: ["Wounds and injuries", "Medical issues that need a health care specialist", "Personalized care plans"],
  },
  {
    slug: "companion-services",
    title: "Companion Services",
    Icon: TbHeartHandshake,
    summary: "Company and a watchful eye for elderly and disabled loved ones.",
    photo: { src: "/home/hero/2.webp", alt: "Nurse and a senior man outdoors", x: -110 },
    intro:
      "We provide high-quality companionship services that ensure the safety and security of the elderly and disabled.",
    text: [
      "Individuals who are experiencing the challenges of health and old age are prone to putting themselves in dangerous situations. Loneliness, depression, and the possibility of falling are not something you would want to risk when it comes to anyone, let alone your loved ones.",
      "Your elders need regular companions to talk to and share their experiences with. They need someone to watch over and take care of them at all hours of the day. Our caregivers are loyal and compassionate individuals whom you can trust with your loved one’s care.",
    ],
    listTitle: "What a companion helps with",
    list: ["Someone to talk to and share experiences with", "Someone to watch over them", "Fewer risks from falls and loneliness"],
  },
  {
    slug: "homemaker-services",
    title: "Homemaker Services",
    Icon: TbWashMachine,
    summary: "Cleaning, errands and grocery shopping, so patients can focus on getting better.",
    photo: { src: "/home/hero/4.webp", alt: "Caregiver and senior woman at home", x: -10 },
    intro: "Taking care of the health also means taking care of the home.",
    text: [
      "Being an agency that strives to provide superior quality home care, we always make sure that our patient’s humble abode is safe, clean, secure, and most importantly, healthy for them to live in.",
      "We take care of the cleaning, the errands, the grocery shopping, and the various other tasks essential to daily living while our patients focus on themselves, on getting better, and living their lives.",
    ],
    listTitle: "What we take care of",
    list: ["Cleaning", "Errands", "Grocery shopping", "Other tasks essential to daily living"],
  },
  {
    slug: "appointment-companion",
    title: "Appointment Companion",
    Icon: TbCar,
    summary: "Reliable company on the way to the doctor and during the visit.",
    photo: { src: "/home/hero/5.webp", alt: "Nurse with a boy in a wheelchair", x: -150 },
    intro:
      "We know how important it is for your loved ones to have reliable company when heading to their doctor’s appointments or any other important engagement.",
    text: [
      "They need someone who can provide safety and security while on the road and is highly trained in handling emergency situations as well. They require someone who can listen and, at the same time, understand the instructions of health care specialists in the event of your absence.",
      "Our appointment companions are just the caregivers your physically and health challenged loved ones need when they have to get out of the house and see their physicians and other health care specialists. They offer the quality care, safety, comfort, and peace of mind needed by elderly and disabled individuals when traveling.",
    ],
    listTitle: "What your companion does",
    list: [
      "Keeps your loved one safe on the road",
      "Is trained to handle emergency situations",
      "Listens to the health care specialist’s instructions when you cannot be there",
    ],
  },
  {
    slug: "dementia-care",
    title: "Dementia Care",
    Icon: TbBrain,
    summary: "Specialized care that helps your elders stay connected to you and their memories.",
    photo: { src: "/home/hero/1.webp", alt: "Senior man with his two grandchildren", x: -60 },
    intro: "We provide specialized dementia care that helps your elders hold on to who they are.",
    text: [
      "In this stage of your loved one’s life, you’d want them to be able to connect with you in any way they can. You’d want them to be able to access happy memories of the past – the memories that made them who they are.",
    ],
    listTitle: "What matters most",
    list: ["Staying connected with family", "Reaching happy memories of the past"],
  },
];
