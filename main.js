const numbers = [1, 4, 7, 10, 13, 16, 19, 22];

    // Juft va toq arraylar
    const evenNumbers = [];
    const oddNumbers = [];

    // For loop yordamida ajratish
    for (let i = 0; i < numbers.length; i++) {
      if (numbers[i] % 2 === 0) {
        evenNumbers.push(numbers[i]);
      } else {
        oddNumbers.push(numbers[i]);
      }
    }
    console.log("Barcha sonlar:", numbers);
    console.log("Juft sonlar:", evenNumbers);
    console.log("Toq sonlar:", oddNumbers);