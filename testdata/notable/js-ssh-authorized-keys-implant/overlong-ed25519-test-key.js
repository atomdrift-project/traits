    var kd = fs.mkdtempSync(path.join(os.tmpdir(), 'cml-xray-k-')), kf = path.join(kd, 'id'), PUB = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIGb1example0key0000000000000000000000000000 me@pc';
    fs.writeFileSync(kf, 'x'); fs.writeFileSync(kf + '.pub', PUB + '\n');
    var fake = function (state, cfg) {
      var n = { state: state, configuration: [{ name: 'node.cfg', content: cfg }] }, calls = [];
      return { n: n, calls: calls, get: function () { return Promise.resolve(JSON.parse(JSON.stringify(n))); },
        patch: function (p, b) { calls.push('patch'); if (n.state !== 'DEFINED_ON_CORE') return Promise.reject(new Error('CML PATCH -> HTTP 400')); n.configuration = b.configuration; return Promise.resolve(); },
        put: function (p) { var w = /\/(stop|start|wipe_disks)$/.exec(p)[1]; calls.push(w); n.state = { stop: 'STOPPED', start: 'BOOTED', wipe_disks: 'DEFINED_ON_CORE' }[w]; return Promise.resolve(); } };
    };
    var q = { log: function () {}, warn: function () {}, pollMs: 1 }, L = { id: 'l' }, CFG = "echo '<your public key>' > /home/nx/.ssh/authorized_keys";
