const FULL_NAME = process.env.FULL_NAME || "suvandita_swaroop";
const DOB_DDMMYYYY = process.env.DOB_DDMMYYYY || "30102004";
const EMAIL = process.env.EMAIL || "suvanditaswaroop@gmail.com";
const ROLL_NUMBER = process.env.ROLL_NUMBER || "22BCE3373";

const isNumericString = (s) => typeof s === "string" && /^-?\d+$/.test(s);
const isAlphaString = (s) => typeof s === "string" && /^[A-Za-z]+$/.test(s);

function alternatingCapsReversed(chars) {
  const rev = chars.reverse();
  return rev.map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join("");
}

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({ is_success: false, message: "Use POST /bfhl" });
  }

  try {
    const { data } = req.body || {};
    if (!Array.isArray(data)) {
      return res.status(200).json({
        is_success: false,
        user_id: `${FULL_NAME.toLowerCase()}_${DOB_DDMMYYYY}`,
        email: EMAIL,
        roll_number: ROLL_NUMBER,
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: ""
      });
    }

    const nums = [];
    const alphas = [];
    const specials = [];

    for (const item of data) {
      if (isNumericString(item)) nums.push(item);
      else if (isAlphaString(item)) alphas.push(item.toUpperCase());
      else specials.push(String(item));
    }

    const even_numbers = nums.filter((n) => Math.abs(parseInt(n, 10)) % 2 === 0);
    const odd_numbers = nums.filter((n) => Math.abs(parseInt(n, 10)) % 2 === 1);

    let sumBig = 0n;
    for (const n of nums) sumBig += BigInt(parseInt(n, 10));
    const sum = sumBig.toString();

    const letters = [];
    for (const item of data) {
      if (isAlphaString(item)) for (const ch of item) letters.push(ch);
    }
    const concat_string = alternatingCapsReversed(letters);

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME.toLowerCase()}_${DOB_DDMMYYYY}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets: alphas,
      special_characters: specials,
      sum,
      concat_string
    });
  } catch (e) {
    return res.status(200).json({
      is_success: false,
      user_id: `${FULL_NAME.toLowerCase()}_${DOB_DDMMYYYY}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: ""
    });
  }
}
