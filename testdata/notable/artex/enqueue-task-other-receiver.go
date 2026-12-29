package c2

import "github.com/Autumn-27/artex/c2client"

type Manager struct{}

func (m *Manager) EnqueueTask(id string) error { return nil }

func dispatch(m *Manager, ctx any, id string) error {
	_ = c2client.FromEnv()
	return m.EnqueueTask(id)
}
