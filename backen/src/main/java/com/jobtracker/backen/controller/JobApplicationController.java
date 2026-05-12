package com.jobtracker.backen.controller;

import com.jobtracker.backen.model.JobApplication;
import com.jobtracker.backen.repository.JobApplicationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:3000")
public class JobApplicationController {

    @Autowired
    private JobApplicationRepository repo;

    // GET all jobs
    @GetMapping
    public List<JobApplication> getAll() {
        return repo.findAll();
    }

    // GET jobs by status (filter)
    @GetMapping("/status/{status}")
    public List<JobApplication> getByStatus(@PathVariable String status) {
        return repo.findByStatus(status);
    }

    // GET jobs by company name (search)
    @GetMapping("/search/{name}")
    public List<JobApplication> search(@PathVariable String name) {
        return repo.findByCompanyNameContainingIgnoreCase(name);
    }

    // POST - add new job
    @PostMapping
    public JobApplication create(@RequestBody JobApplication job) {
        return repo.save(job);
    }

    // PUT - update job
    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id, @RequestBody JobApplication job) {
        job.setId(id);
        return repo.save(job);
    }

    // DELETE - remove job
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}