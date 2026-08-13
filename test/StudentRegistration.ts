import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("StudentRegistration", async () => {
  async function deployContract() {
    const { viem } = await network.create();

    const [owner, student1, student2] =
      await viem.getWalletClients();

    const studentRegistration =
      await viem.deployContract("StudentRegistration");

    return {
      studentRegistration,
      owner,
      student1,
      student2,
    };
  }

  test("should deploy successfully", async () => {
    const { studentRegistration } = await deployContract();

    assert.ok(studentRegistration.address);
  });

  test("should register a student", async () => {
    const { studentRegistration, student1 } =
      await deployContract();

    await studentRegistration.write.registerStudent(
      ["Yusuf", 23n, "Mechanical Engineering"],
      {
        account: student1.account,
      }
    );

    const student =
      await studentRegistration.read.getStudent([
        student1.account.address,
      ]);

    assert.equal(student[0], "Yusuf");
    assert.equal(student[1], 23n);
    assert.equal(student[2], "Mechanical Engineering");
    assert.equal(student[3], true);
  });

  test("should know whether a student is registered", async () => {
    const { studentRegistration, student1 } =
      await deployContract();

    await studentRegistration.write.registerStudent(
      ["Yusuf", 23n, "Mechanical Engineering"],
      {
        account: student1.account,
      }
    );

    const registered =
      await studentRegistration.read.isRegistered([
        student1.account.address,
      ]);

    assert.equal(registered, true);
  });

  test("should prevent duplicate registration", async () => {
    const { studentRegistration, student1 } =
      await deployContract();

    await studentRegistration.write.registerStudent(
      ["Yusuf", 23n, "Mechanical Engineering"],
      {
        account: student1.account,
      }
    );

    await assert.rejects(
      studentRegistration.write.registerStudent(
        ["Yusuf", 23n, "Computer Science"],
        {
          account: student1.account,
        }
      )
    );
  });

  test("should reject an empty name", async () => {
    const { studentRegistration, student1 } =
      await deployContract();

    await assert.rejects(
      studentRegistration.write.registerStudent(
        ["", 23n, "Mechanical Engineering"],
        {
          account: student1.account,
        }
      )
    );
  });

  test("should reject an invalid age", async () => {
    const { studentRegistration, student1 } =
      await deployContract();

    await assert.rejects(
      studentRegistration.write.registerStudent(
        ["Yusuf", 0n, "Mechanical Engineering"],
        {
          account: student1.account,
        }
      )
    );
  });

  test("should reject an empty course", async () => {
    const { studentRegistration, student1 } =
      await deployContract();

    await assert.rejects(
      studentRegistration.write.registerStudent(
        ["Yusuf", 23n, ""],
        {
          account: student1.account,
        }
      )
    );
  });

  test("owner should be able to remove a student", async () => {
    const { studentRegistration, owner, student1 } =
      await deployContract();

    await studentRegistration.write.registerStudent(
      ["Yusuf", 23n, "Mechanical Engineering"],
      {
        account: student1.account,
      }
    );

    await studentRegistration.write.removeStudent(
      [student1.account.address],
      {
        account: owner.account,
      }
    );

    const registered =
      await studentRegistration.read.isRegistered([
        student1.account.address,
      ]);

    assert.equal(registered, false);
  });

  test("non-owner should not be able to remove a student", async () => {
    const { studentRegistration, student1, student2 } =
      await deployContract();

    await studentRegistration.write.registerStudent(
      ["Yusuf", 23n, "Mechanical Engineering"],
      {
        account: student1.account,
      }
    );

    await assert.rejects(
      studentRegistration.write.removeStudent(
        [student1.account.address],
        {
          account: student2.account,
        }
      )
    );
  });
});