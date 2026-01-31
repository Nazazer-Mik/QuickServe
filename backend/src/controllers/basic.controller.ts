import app from '@/server';

const ws = app.getSocket();

ws.on('message', function message(data) {
  console.log('WS MESSAGE: ' + data);
});
