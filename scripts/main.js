function $(id) {
    return document.getElementById(id)
}

//initialise variables/arrays
let BMI = 0
let height = 0
let weight = 0
let healthy_weight = 0
let steps = []
let totalSteps = 0
let averageSteps = 0
let days_to_burn_weight = 0


//When either checkbox is clicked, update the html content.
window.oninput = function () {

    if ($("lbs").checked == false) {
        $("labelWeight").innerText = "Enter your weight (kg): "
        $("weight").placeholder = "kg"
    }
    if ($("lbs").checked == true) {
        $("labelWeight").innerText = "Enter your weight (lbs): "
        $("weight").placeholder = "lbs"
    }
    
}

//change meters input box to feet and inches
function convertToFeet() {
    if ($("feetBox").checked == true) {
        $("labelHeight").innerText = "Enter your height (ft): ";
        $("heightInput").innerHTML = `
            <label for="heightFeet"></label>
            <input type="number" id="heightFeet" min="1" placeholder="feet"> 
            <label for="heightInches"></label>
            <input type="number" id="heightInches" min="1" placeholder="inches"> `;
    }
    else {
        $("labelHeight").innerText = " Enter your height (m): ";
        $("heightInput").innerHTML = `
            <label for="height"></label>
            <input type="number" id="height" min="1" placeholder="meters">`;
    }
}

//calculate users BMI
function generateBMI() {

    $("averageSteps").innerText = ""
    $("avg_steps").innerText = ""
    $("days").innerText = ""
    $("steps").value = ""
    $("steps").placeholder = "steps"
    steps = []
    

    //calculate BMI and display all weight values in kg as long as all input boxes are used
    if ($("lbs").checked == false) {

        if ($("feetBox").checked == false && ($("weight").value == "" || $("weight").value < 0 || $("height").value < 0 || $("height").value == "" || $("age").value == "" || $("age").value < 0)) {
            $("result").innerText = `Invalid Input(s)`
        }
        else if ($("feetBox").checked == true && ($("weight").value == "" || $("weight").value < 0 || $("heightFeet").value == "" || $("heightFeet".value < 0) || $("heightInches").value == "" || $("heightInches").value < 0  || $("age").value == "") || $("age").value < 0) {
            $("result").innerText = `Invalid Input(s)`
        }
        else {
            $("step_button").disabled = false
            weight = parseFloat($("weight").value);

            console.log(weight);

            if ($("feetBox").checked == true) {
                let feet = parseInt($("heightFeet").value);
                let inches = parseFloat($("heightInches").value);

                console.log(feet);
                console.log(inches);

                height = ((feet / 3.281) + (inches / 39.37)).toFixed(2)
                console.log(height)

            }
            else {
                height = parseFloat($("height").value);
                console.log(height);


            }

            BMI = (weight / (height * height)).toFixed(2)
            console.log("BMI: " + BMI)

            //calculate BMI for those 18+ years
            if ($("age").value >= 18) {
                $("currentBMI").innerText = BMI
                $("currentWeight").innerText = `${weight}kg`

                //overweight
                if (BMI > 24.9 && BMI < 30) {
                    healthy_weight = ((24.9 * height * height)).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the overweight category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}kg.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}kg`
                }

                //underweight
                else if (BMI < 18.5) {
                    healthy_weight = ((18.5 * height * height)).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the underweight category.<br> 
                    In order to reach an optimal BMI you need to gain ${(healthy_weight - weight).toFixed(2)}kg.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}kg`
                }

                //obese
                else if (BMI >= 30) {
                    healthy_weight = ((24.9 * height * height)).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the obese category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}kg.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}kg`
                }

                //healthy
                else {
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the healthy category.<br>
                    Keep up the good work!</p>`
                    $("desiredWeight").innerText = `${weight}kg`
                }
            }

            //calculate BMI for those under 18
            else {
                $("currentBMI").innerText = BMI
                $("currentWeight").innerText = weight

                //overweight
                if (BMI > 20.2 && BMI <= 23.2) {
                    healthy_weight = ((20.2 * height * height)).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the overweight category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}kg.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}kg`
                }

                //underweight
                else if (BMI < 14.5) {
                    healthy_weight = ((14.5 * height * height)).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the underweight category.<br> 
                    In order to reach an optimal BMI you need to gain ${(healthy_weight - weight).toFixed(2)}kg.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}kg`
                }

                //obese
                else if (BMI > 23.2) {
                    healthy_weight = ((20.2 * height * height)).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the obese category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}kg.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}kg`
                }

                //healthy
                else {
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the healthy category.<br>
                    Keep up the good work!</p>`
                    $("desiredWeight").innerText = `${weight}kg`
                }
            }
        }
    }
    //calculate BMI and display all weight values in lbs as long as all input boxes are used
    if ($("lbs").checked == true) {

        if ($("feetBox").checked == false && ($("weight").value == "" || $("weight").value < 0 || $("height").value < 0 || $("height").value == "" || $("age").value == "" || $("age").value < 0)) {
            $("result").innerText = `Invalid Input(s)`
        }
        else if ($("feetBox").checked == true && ($("weight").value == "" || $("weight").value < 0 || $("heightFeet").value == "" || $("heightFeet".value < 0) || $("heightInches").value == "" || $("heightInches").value < 0  || $("age").value == "") || $("age").value < 0) {
            $("result").innerText = `Invalid Input(s)`
        }
        else {
            $("step_button").disabled = false
            weight = parseFloat($("weight").value);

            console.log(weight);

            if ($("feetBox").checked == true) {
                let feet = parseInt($("heightFeet").value);
                let inches = parseFloat($("heightInches").value);

                console.log(feet);
                console.log(inches);

                height = ((feet / 3.281) + (inches / 39.37)).toFixed(2)
                console.log(height)

            }
            else {
                height = parseFloat($("height").value);
                console.log(height);


            }

            let lbs = parseFloat($("weight").value)
            weight = (lbs / 2.205).toFixed(2)
            BMI = (weight / (height * height)).toFixed(2)


            console.log("BMI: " + BMI)


            //BMI for those 18+
            if ($("age").value >= 18) {
                $("currentBMI").innerText = BMI
                $("currentWeight").innerText = `${lbs}lbs`

                //overweight
                if (BMI > 24.9 && BMI < 30) {
                    weight = weight * 2.205
                    healthy_weight = ((24.9 * height * height) * 2.205).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the overweight category.<br> 
                    In order to reach an optimal BMI you need to lose ${((weight - healthy_weight)).toFixed(2)}lbs.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}lbs`
                }

                //underweight
                else if (BMI < 18.5) {
                    weight = weight * 2.205
                    healthy_weight = ((18.5 * height * height) * 2.205).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the underweight category.<br> 
                    In order to reach an optimal BMI you need to gain ${(healthy_weight - weight).toFixed(2)}lbs.</p>`
                    $("desiredWeight").innerText = parseFloat((healthy_weight + weight).toFixed(2))
                }

                //obese
                else if (BMI >= 30) {
                    weight = weight * 2.205
                    healthy_weight = ((24.9 * height * height) * 2.205).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the obese category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}lbs.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}lbs`
                }

                //healthy
                else {
                    weight = weight * 2.205
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the healthy category.<br>
                    Keep up the good work!</p>`
                    $("desiredWeight").innerText = `${(weight).toFixed(2)}lbs`
                }
            }
            //those under 18
            else {
                $("currentBMI").innerText = BMI
                $("currentWeight").innerText = (weight * 2.205).toFixed(2) + "lbs"

                //overweight
                if (BMI > 20.2 && BMI <= 23.2) {
                    weight = weight * 2.205
                    healthy_weight = ((20.2 * height * height) * 2.205).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the overweight category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}lbs.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}lbs`
                }

                //underweight
                else if (BMI < 14.5) {
                    weight = weight * 2.205
                    healthy_weight = ((14.5 * height * height) * 2.205).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the underweight category.<br> 
                    In order to reach an optimal BMI you need to gain ${(healthy_weight - weight).toFixed(2)}lbs.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}lbs`
                }

                //obese
                else if (BMI > 23.2) {
                    weight = weight * 2.205
                    healthy_weight = ((20.2 * height * height) * 2.205).toFixed(2)
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the obese category.<br> 
                    In order to reach an optimal BMI you need to lose ${(weight - healthy_weight).toFixed(2)}lbs.</p>`
                    $("desiredWeight").innerText = `${healthy_weight}lbs`
                }

                //healthy
                else {
                    weight = weight * 2.205
                    $("result").innerHTML = `<p>Your BMI is ${BMI}. <br> Your BMI is in the healthy category.<br>
                    Keep up the good work!</p>`
                    $("desiredWeight").innerText = `${weight.toFixed(2)}lbs`
                }
            }
        }
    }
}
//resets all inputs/variables/arrays/html content
function resetData() {
    $("weight").value = ""
    $("result").innerText = ""
    $("age").value = ""
    $("days").innerText = 0
    $("currentBMI").innerText = 0
    $("currentWeight").innerText = 0
    $("desiredWeight").innerText = 0
    $("avg_steps").innerText = 0
    $("avg_button").disabled = true
    $("step_button").disabled = true
    $("steps").value = ""
    averageSteps = 0
    totalSteps = 0
    steps = []
    $("averageSteps").innerText = ""
    $("feetBox").checked = false
    $("lbs").checked = false
    $("labelHeight").innerText = " Enter your height (m): ";
    $("heightInput").innerHTML = `
            <label for="height"></label>
            <input type="number" id="height" min="1" placeholder="meters">`;

    if ($("feetBox").checked == true) {
        $("heightInches").value = ""
        $("heightFeet").value = ""
    }
    else {
        $("height").value = ""
    }
}

//add the inpuuted steps to the steps array
function addSteps() {
    if ($("steps").value == "" || $("steps").value < 0) {
        $("averageSteps").innerText = "Invalid input"
    }
    else {
        steps.push(parseInt($("steps").value))
        console.log(steps)
        $("averageSteps").innerText = ""
        $("avg_button").disabled = false
    }

}

//calculates the users average steps from the list and uses this, along with BMI, 
//to tell the user how many days of walking it would take to reach a healthy weight
function average_steps_walked() {
    totalSteps = 0
    for (let i = 0; i < steps.length; i++) {
        totalSteps += steps[i]
    }
    console.log(totalSteps)

    averageSteps = parseInt((totalSteps / steps.length))
    console.log("Average: " + averageSteps)
    if (steps.length == 0 && isNaN(averageSteps)) {
        alert("Error")
    }
    else {
        $("avg_steps").innerText = averageSteps
        if ($("lbs").checked == false) {
            if ($("desiredWeight").innerText == $("currentWeight").innerText) {
                $("averageSteps").innerText = `You walk, on average, ${averageSteps} steps daily!.
                To maintain your healthy weight of ${weight}kg, continue to walk around ${averageSteps} steps daily!`

            }
            else {

                burn_Calories()
                $("averageSteps").innerText = `You walk, on average, ${averageSteps} steps daily!. 
                In order to reach your desired weight of ${healthy_weight}kg, you need to walk around ${averageSteps} steps a day for ${days_to_burn_weight}  days!`
                $("days").innerText = days_to_burn_weight

            }
        }
        else {
            if ($("desiredWeight").innerText == $("currentWeight").innerText) {
                $("averageSteps").innerText = `You walk, on average, ${averageSteps} steps daily!.
                To maintain your healthy weight of ${weight}lbs, continue to walk around ${averageSteps} steps daily!`

            }
            else {

                burn_Calories()
                $("averageSteps").innerText = `You walk, on average, ${averageSteps} steps daily!. 
                In order to reach your desired weight of ${healthy_weight}lbs, you need to walk around ${averageSteps} steps a day for ${days_to_burn_weight}  days!`
                $("days").innerText = days_to_burn_weight

            }
        }


    }

}

//models how many days it would take to burn a desired weight.
function burn_Calories() {
    if ($("lbs").checked == false) {
        let weight_difference = weight - healthy_weight
        //10000 steps/day = 275 cals burned
        let cal_per_step = 0.0275

        //calories burned = 0.0275 * your average amount of steps
        let cal_burned = cal_per_step * averageSteps

        //1 cal burned = 1/7700 kg
        let kg_lost = cal_burned * (1 / 7700)

        //
        days_to_burn_weight = ((((weight_difference) * (cal_burned / kg_lost)) * ((averageSteps / cal_burned)) / averageSteps)).toFixed(0)

        console.log("days: " + days_to_burn_weight)

        return days_to_burn_weight
    }
    else {
        let weight_difference = (weight - healthy_weight) * 2.205
        //10000 steps/day = 275 cals burned
        let cal_per_step = 0.0275

        //calories burned = 0.0275 * your average amount of steps
        let cal_burned = cal_per_step * averageSteps

        //1 cal burned = 1/1700 kg
        let pound_lost = (cal_burned * (1 / 1700))

        //
        days_to_burn_weight = ((((weight_difference) * (cal_burned / pound_lost)) * ((averageSteps / cal_burned)) / averageSteps)).toFixed(0)

        console.log("days: " + days_to_burn_weight)

        return days_to_burn_weight
    }
}
