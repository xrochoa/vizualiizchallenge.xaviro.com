'use strict';


/*BUTTON EVENTS*/

/*Elevator Buttons*/
var elevatorButtons = document.getElementsByTagName('td');
var mappedButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]; //mapped according to order in HTML table

/*Floor Buttons*/
var floors = document.getElementsByClassName('floor');
//different button per CSS style
var arrowDownButton;
var arrowUpButton;

//asign onclick event to all button for each of the 10 floors
for (var i = 0; i < 10; i++) {

    //use closure to change color and call goToFloor function on click event for Elevator Buttons
    (function(index) {

        elevatorButtons[i].onclick = function() {
            goToFloor(index);

            if (index !== currentFloor) {
                this.setAttribute('class', 'button-yellow');

            } else {
                displayMessage();
            }
        }

    })(mappedButtons[i]);

    //use closure to change color and call goToFloor function on click event for Floor Buttons
    (function(index) {
        //used this method to get buttons by floor and easy indexing
        arrowDownButton = floors[i].getElementsByClassName('arrow-down')[0];
        arrowUpButton = floors[i].getElementsByClassName('arrow-up')[0];

        //separated these into condictions since CSS changes for the type of button
        if (arrowDownButton != undefined) {
            arrowDownButton.onclick = function() {
                goToFloor(index);

                if (index !== currentFloor) {
                    this.setAttribute('class', 'arrow-down down-yellow');
                } else {
                    displayMessage();
                }
            }
        }

        if (arrowUpButton != undefined) {
            arrowUpButton.onclick = function() {
                goToFloor(index);

                if (index !== currentFloor) {
                    this.setAttribute('class', 'arrow-up up-yellow');
                } else {
                    displayMessage();
                }
            }
        }
    })(9 - i);


}


/*GO TO FLOOR FUNCTION*/

var queue = []; //keeps track of clicked buttons
var currentFloor = 0; //keeps track of elevator current floor

//arrows at top indicating elevator direction
var barArrowUp = document.getElementById('status-bar').getElementsByClassName('arrow-up')[0];
var barArrowDown = document.getElementById('status-bar').getElementsByClassName('arrow-down')[0];


function goToFloor(number) {
    queue.unshift(number);
    //add floor to beginning queue and calls timer function if timer is not already running
    if (timerIsRunning === 0) {
        timer();
    }

}

/*TIMER FUNCTION*/

var timerIsRunning = 0;


function timer() {

    var floorToGoTo = queue[queue.length - 1]; //uses the last element in queue as the floor to go to
    var difference = currentFloor - floorToGoTo; //difference between floors

    timerIsRunning = 1;

    //if elevator has to go down
    if (difference > 0) {

        barArrowDown.style.borderTopColor = '#f39c12';

        setTimeout(function() {
            currentFloor--;
            updateStatusBar();
            timer();

        }, 1000);

        //if elevator has to go up
    } else if (difference < 0) {
        barArrowUp.style.borderBottomColor = '#f39c12';

        setTimeout(function() {
            currentFloor++;
            updateStatusBar();
            timer();

        }, 1000);

        //if elevator is in requested floor
    } else {

        queue.pop();

        //remove color syle from button
        resetColors(currentFloor);


        if (queue[queue.length - 1] != undefined) {
            displayMessage();
            document.getElementById('pause').style.opacity = 1;

            setTimeout(function() {
                updateStatusBar();
                document.getElementById('pause').style.opacity = 0;

                timer();
            }, 3000);

        } else {
            displayMessage();
            timerIsRunning = 0;
        }

    }


}

/*RESET BUTTONS COLOR WHEN REACHED FLOOR*/
function resetColors(current) {

    var arrowDownButton = document.getElementsByClassName('floor')[9 - current].getElementsByClassName('arrow-down')[0];
    if (arrowDownButton != undefined) {
        arrowDownButton.setAttribute('class', 'arrow-down');
    }

    var arrowUpButton = document.getElementsByClassName('floor')[9 - current].getElementsByClassName('arrow-up')[0];
    if (arrowUpButton != undefined) {
        arrowUpButton.setAttribute('class', 'arrow-up');
    }

    elevatorButtons[mappedButtons.indexOf(current)].setAttribute('class', '');

    barArrowDown.style.borderTopColor = '#222';
    barArrowUp.style.borderBottomColor = '#222';

}

/*TOP BAR AND ELEVATOR CHANGES*/
//elevator CSS top property array
var boxAnimation = ['189px', '168px', '147px', '126px', '105px', '84px', '63px', '42px', '21px', '0px'];

function updateStatusBar() {
    document.getElementById('box').style.top = boxAnimation[currentFloor]; //moves elevator
    document.getElementById('current-floor').innerHTML = currentFloor; //changes floor number
}

updateStatusBar();

/*ALREADY IN FLOOR MESSAGE*/

function displayMessage() {
    var message = document.getElementById('message');
    message.textContent = 'This is floor ' + currentFloor;
    message.style.opacity = 1;

    setTimeout(function() {
        message.style.opacity = 0;
    }, 1000);

}