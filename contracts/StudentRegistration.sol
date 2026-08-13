// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract StudentRegistration {
    address public owner;

    struct Student {
        string name;
        uint256 age;
        string course;
        bool registered;
    }

    mapping(address => Student) private students;

    event StudentRegistered(
        address indexed studentAddress,
        string name,
        uint256 age,
        string course
    );

    event StudentRemoved(address indexed studentAddress);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }

    function registerStudent(
        string memory _name,
        uint256 _age,
        string memory _course
    ) public {
        require(!students[msg.sender].registered, "Student already registered");
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(_age > 0, "Age must be greater than zero");
        require(bytes(_course).length > 0, "Course cannot be empty");

        students[msg.sender] = Student({
            name: _name,
            age: _age,
            course: _course,
            registered: true
        });

        emit StudentRegistered(
            msg.sender,
            _name,
            _age,
            _course
        );
    }

    function getStudent(
        address _studentAddress
    )
        public
        view
        returns (
            string memory name,
            uint256 age,
            string memory course,
            bool registered
        )
    {
        Student memory student = students[_studentAddress];

        return (
            student.name,
            student.age,
            student.course,
            student.registered
        );
    }

    function isRegistered(
        address _studentAddress
    ) public view returns (bool) {
        return students[_studentAddress].registered;
    }

    function removeStudent(
        address _studentAddress
    ) public onlyOwner {
        require(
            students[_studentAddress].registered,
            "Student is not registered"
        );

        delete students[_studentAddress];

        emit StudentRemoved(_studentAddress);
    }
}
