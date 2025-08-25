const { createApp } = Vue;

createApp({
  data() {
    return {
      newTask: { title: '', desc: '', date: '' },
      tasks: []
    }
  },
  methods: {
    addTask() {
      if (this.newTask.title.trim() === '') return;
      this.tasks.push({
        title: this.newTask.title,
        desc: this.newTask.desc,
        date: this.newTask.date,
        completed: false
      });
      this.newTask = { title: '', desc: '', date: '' }; // limpiar campos
    },
    deleteTask(index) {
      this.tasks.splice(index, 1);
    },
    isExpired(date) {
      if (!date) return false;
      const today = new Date().toISOString().split('T')[0];
      return date < today; // true si ya pasó
    }
  }
}).mount('#app');
