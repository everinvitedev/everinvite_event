const Agenda = require('agenda');

class AgendaClass {
    constructor() {
        this.agenda = new Agenda({ db: { address: global.dbUrl, collection: 'agenda_jobs' } });

        this.agenda.on('ready', () => {
            this.agenda.every('5 seconds', 'start new play');
            this.agenda.start();
        });

        this.agenda.define('start new play', (job, done) => {
            console.log('Agenda working in every 5 seconds');
            done();
        });
    }
}

module.exports = new AgendaClass();
