import express from "express";
import cors from "cors";
import countries from "./data.json" with { type: "json" };

const app = express();

app.use(cors());

app.get("/api/countries", (request, response) => {
  response.json(countries);
});
app.get("/api/countries/:name", (request, response) => {
  const name = request.params.name;
  const country = countries.find((c) => c.name === name);

  if (country) {
    response.json(country);
  } else {
    response.status(404).end();
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
