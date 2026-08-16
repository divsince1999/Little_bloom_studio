export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  features: string[];
}

export interface ExtraCharge {
  name: string;
  price: number;
}

export interface PricingCategory {
  title: string;
  subtitle?: string;
  packages: PricingPackage[];
  extras: ExtraCharge[];
}

export const NEWBORN_INDOOR: PricingCategory = {
  title: "New Born",
  subtitle: "Indoor",
  packages: [
    {
      id: "nb-in-1",
      name: "1 Set Up",
      price: 1349,
      features: [
        "Single Session (1 Setup)",
        "All Raw Images",
        "6 Retouched High Resolution Images",
        "1 Insta Story",
      ],
    },
    {
      id: "nb-in-2",
      name: "2 Set Up",
      price: 2500,
      features: [
        "Single Session (2 Setup)",
        "All Raw Images",
        "12 Retouched High Resolution Images",
        "2 Insta Story",
      ],
    },
    {
      id: "nb-in-3",
      name: "3 Set Up",
      price: 4000,
      features: [
        "Single Session (3 Setup)",
        "All Raw Images",
        "18 Retouched High Resolution Images",
        "3 Insta Story",
      ],
    },
  ],
  extras: [
    { name: "Cake Smash Reel", price: 1999 },
    { name: "Extra Images", price: 199 },
    { name: "Extra Reel Charge", price: 1499 },
  ],
};

export const NEWBORN_YEARLY: PricingCategory = {
  title: "New Born",
  subtitle: "Yearly",
  packages: [
    {
      id: "nb-yr-1",
      name: "Yearly Package",
      price: 15999,
      features: [
        "Every Month 1 Setup",
        "All Raw Images",
        "6 Retouched High Resolution Images",
        "1 Insta Story",
        "10 Page Album",
        "1 Mug",
        "Every 3 Month Family Photography",
        "1 Reel Indoor",
      ],
    },
  ],
  extras: [
    { name: "Extra Reel Charge", price: 1999 },
    { name: "Extra Images", price: 199 },
    { name: "Cake Smash Reel", price: 1499 },
  ],
};

export const MATERNITY_OUTDOOR: PricingCategory = {
  title: "Maternity",
  subtitle: "Outdoor",
  packages: [
    {
      id: "mat-out-1",
      name: "1 Outfit",
      price: 3999,
      features: [
        "Single Session (1 Outfit)",
        "All Raw Images",
        "8 Retouched High Resolution Images",
        "1 Insta Story",
      ],
    },
    {
      id: "mat-out-2",
      name: "2 Outfit",
      price: 7499,
      features: [
        "Single Session (2 Outfit)",
        "All Raw Images",
        "16 Retouched High Resolution Images",
        "2 Insta Story",
      ],
    },
    {
      id: "mat-out-3",
      name: "3 Outfit",
      price: 9999,
      features: [
        "Single Session (3 Outfit)",
        "All Raw Images",
        "25 Retouched High Resolution Images",
        "3 Insta Story",
        "1 Reel",
      ],
    },
  ],
  extras: [
    { name: "Gender Reveal", price: 4999 },
    { name: "Extra Images", price: 399 },
    { name: "Extra Reel Charge", price: 2999 },
  ],
};

export const MATERNITY_INDOOR: PricingCategory = {
  title: "Maternity",
  subtitle: "Indoor",
  packages: [
    {
      id: "mat-in-1",
      name: "1 Outfit",
      price: 2999,
      features: [
        "Single Session (1 Outfit)",
        "All Raw Images",
        "8 Retouched High Resolution Images",
        "1 Insta Story",
      ],
    },
    {
      id: "mat-in-2",
      name: "2 Outfit",
      price: 5499,
      features: [
        "Single Session (2 Outfit)",
        "All Raw Images",
        "16 Retouched High Resolution Images",
        "2 Insta Story",
      ],
    },
    {
      id: "mat-in-3",
      name: "3 Outfit",
      price: 7999,
      features: [
        "Single Session (3 Outfit)",
        "All Raw Images",
        "25 Retouched High Resolution Images",
        "3 Insta Story",
        "1 Reel",
      ],
    },
  ],
  extras: [
    { name: "Gender Reveal", price: 2999 },
    { name: "Extra Images", price: 199 },
    { name: "Extra Reel Charge", price: 1499 },
  ],
};

export const PRICING_DATA = {
  newborn: {
    indoor: NEWBORN_INDOOR,
    yearly: NEWBORN_YEARLY,
  },
  maternity: {
    indoor: MATERNITY_INDOOR,
    outdoor: MATERNITY_OUTDOOR,
  },
};
