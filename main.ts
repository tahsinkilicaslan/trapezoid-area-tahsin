let a_base = 0
let b_base = 0
let h_height = 0
game.splash("What is your base (a)")
a_base = game.askForNumber("")
game.splash("What is your base (b)")
b_base = game.askForNumber("")
game.splash("What is your height (h)")
h_height = game.askForNumber("")
let First_calculation = a_base + b_base
let Second_calculation = First_calculation * (0.5 * h_height)
game.splash("Your area is:")
game.splash(Second_calculation)
game.splash("in units squared")
