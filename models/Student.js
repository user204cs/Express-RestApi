// Student Model

class Student {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.isDeleted = false;
        // etc
    }

    moyenne() {
        return 0;
    }
}

module.exports = Student;
