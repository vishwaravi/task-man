using MongoDB.Driver;
using TaskManagerApi.Models;
using Microsoft.Extensions.Options;

namespace TaskManagerApi.Services;

public class TaskService
{
    private readonly IMongoCollection<TaskItem> _tasks;

    public TaskService(IMongoClient client, IOptions<MongoDbSettings> settings)
    {
        var database = client.GetDatabase(settings.Value.DatabaseName);
        _tasks = database.GetCollection<TaskItem>(settings.Value.TasksCollectionName);
    }

    public async Task<List<TaskItem>> GetAllAsync() =>
        await _tasks.Find(_ => true).ToListAsync();

    public async Task<TaskItem?> GetByIdAsync(string id) =>
        await _tasks.Find(t => t.Id == id).FirstOrDefaultAsync();

    public async Task<TaskItem> CreateAsync(TaskItem task)
    {
        await _tasks.InsertOneAsync(task);
        return task;
    }

    public async Task UpdateAsync(string id, TaskItem taskIn) =>
        await _tasks.ReplaceOneAsync(t => t.Id == id, taskIn);

    public async Task DeleteAsync(string id) =>
        await _tasks.DeleteOneAsync(t => t.Id == id);
}
