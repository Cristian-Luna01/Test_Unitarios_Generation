const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add() should correctly add a user that is not currently in the list', () => {
    let userCristian = new User(8080, "Cristian", "cristian@generation.org");
    
    expect(userController.getUsers()).not.toContain(userCristian);
    
    userController.add(userCristian);
    expect(userController.getUsers()).toContain(userCristian);
});

test('remove() should not alter the list when trying to remove a non-existent user', () => {
    let userMike = new User(9090, "Mike", "mike@generation.org");
    let initialLength = userController.getUsers().length;
    
    userController.remove(userMike);
    
    expect(userController.getUsers().length).toBe(initialLength);
});

test('findByEmail() should find and return the user by their email address', () => {
    let userTest = new User(12345, "TestName", "test@generation.org");
    userController.add(userTest);
    
    expect(userController.findByEmail("test@generation.org")).toEqual(userTest);
});

test('findByEmail() should return undefined if the email does not exist', () => {
    expect(userController.findByEmail("fake_email@generation.org")).toBeUndefined();
});

test('findById() should find and return the user by their ID', () => {
    let userTestId = new User(777, "TestId", "testid@generation.org");
    userController.add(userTestId);
    
    expect(userController.findById(777)).toEqual(userTestId);
});

test('findById() should return undefined if the ID does not exist', () => {
    expect(userController.findById(999999)).toBeUndefined();
});