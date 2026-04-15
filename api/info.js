export default function handler(req, res) {
  const { number } = req.query;

  if (number == "123") {
    res.json({
      name: "Aryan",
      city: "Patna",
      address: "Mithapur, Patna, Bihar, India"
    });
  } else {
    res.json({ message: "Not found" });
  }
}
