const entry = "My umbrella didn't break, it filed for divorce mid-storm — said I was only using it when things got wet, then flipped inside out and left me for the wind.";
if (entry.includes("\n")) throw new Error("entry must be one line");
console.log(entry);
