import React, { useEffect, useState } from "react";
import ProviderJobCard from "@/components/ProviderJobCard";
import { useProviders } from "@/context/ProviderContext";
import { getProviderJobs } from "@/lib/api";
import { acceptJob, rejectJob, completeJob } from "@/lib/api";

const Provider = () => {
  const { currentProvider, providers, setCurrentProvider } = useProviders();
  const [providerJobs, setProviderJobs] = useState([]);

  useEffect(() => {
    if (!currentProvider?.id) return;

    const loadProviderJobs = async (providerId) => {
      try {
        const jobs = (await getProviderJobs(providerId)).data;
        setProviderJobs(jobs);
        console.log(jobs);
      } catch (error) {
        console.error(error.message);
      }
    };
    loadProviderJobs(currentProvider.id);
  }, [currentProvider?.id]);

  const handleAcceptJob = async (jobId) => {
    try {
      await acceptJob(jobId);

      setProviderJobs((prev) =>
        prev.map((job) =>
          job.id === jobId ? { ...job, status: "in_progress" } : job,
        ),
      );
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleRejectJob = async (jobId) => {
    try {
      await rejectJob(jobId);

      setProviderJobs((prev) =>
        prev.map((job) =>
          job.id === jobId
            ? { ...job, status: "rejected", provider_id: null }
            : job,
        ),
      );
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleCompleteJob = async (jobId) => {
    try {
      await completeJob(jobId);

      setProviderJobs((prev) =>
        prev.map((job) =>
          job.id === jobId ? { ...job, status: "completed" } : job,
        ),
      );
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      {/* HEADER (fixed in layout) */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h2 className="text-lg font-medium">Provider Jobs</h2>

        <div className="flex items-center gap-2">
          <span>Current Provider:</span>

          <select
            className="border px-2 py-1 rounded"
            value={currentProvider?.id}
            onChange={(e) => {
              const selectedProvider = providers.find(
                (p) => p.id === Number(e.target.value),
              );
              setCurrentProvider(selectedProvider);
            }}
          >
            {providers.map((provider) => (
              <option key={provider.id} value={provider.id}>
                {provider.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* SCROLLABLE JOB LIST */}
      <div className="flex-1 overflow-y-auto pr-2">
        <div className="grid gap-4">
          {providerJobs.map((job) => (
            <ProviderJobCard
              key={job.id}
              job={job}
              onAccept={handleAcceptJob}
              onReject={handleRejectJob}
              onComplete={handleCompleteJob}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Provider;
