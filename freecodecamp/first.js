function complementaryDNA(strand) {
  // DNA consists of the letters "A", "C", "G", and "T".
  // The letters "A" and "T" complement each other.
  // The letters "C" and "G" complement each other.
  // For example, given "ACGT", return "TGCA".
  let newStrand = "";
  for (let i = 0; i < strand.length; i++) {
    if (strand[i] === "A") {
      newStrand += "T";
    }
    if (strand[i] === "T") {
      newStrand += "A";
    }
    if (strand[i] === "C") {
      newStrand += "G";
    }
    if (strand[i] === "G") {
      newStrand += "C";
    }
  }

  return newStrand;
}

let result = complementaryDNA("ATGCGTACGTTAGC");
console.log(result); // Output: "TGCA"
// Waiting:2. complementaryDNA("ATGCGTACGTTAGC") should return "TACGCATGCAATCG".
