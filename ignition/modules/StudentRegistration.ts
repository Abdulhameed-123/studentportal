import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const StudentRegistrationModule = buildModule(
  "StudentRegistrationModule",
  (m) => {
    const studentRegistration = m.contract("StudentRegistration");

    return {
      studentRegistration,
    };
  }
);

export default StudentRegistrationModule;