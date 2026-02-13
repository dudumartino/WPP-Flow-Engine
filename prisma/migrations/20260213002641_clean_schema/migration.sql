/*
  Warnings:

  - You are about to drop the `Flow` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `FlowExecution` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `FlowStep` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "FlowExecution" DROP CONSTRAINT "FlowExecution_contactId_fkey";

-- DropForeignKey
ALTER TABLE "FlowExecution" DROP CONSTRAINT "FlowExecution_flowId_fkey";

-- DropForeignKey
ALTER TABLE "FlowStep" DROP CONSTRAINT "FlowStep_flowId_fkey";

-- DropTable
DROP TABLE "Flow";

-- DropTable
DROP TABLE "FlowExecution";

-- DropTable
DROP TABLE "FlowStep";
