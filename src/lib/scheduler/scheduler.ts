import cron, { ScheduledTask } from "node-cron";
import { CollectRankJob } from "./job";

export class CollectRankScheduler {
  private task?: ScheduledTask;

  constructor(private readonly job: CollectRankJob) {}

  async start() {
    this.task = cron.schedule("* * * * *", () => {
      void this.job.run();
    });
    {
      timezone: "Asia/Seoul";
    }
  }

  async stop() {
    this.task?.stop();
  }
}
