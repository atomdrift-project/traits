package service

import "github.com/chu0119/pojun/db"

// Interface declarations and documentation do not implement a controller.
type Store interface {
    TakePendingC2Tasks(int64, int) ([]db.C2Task, error)
    CompleteC2TaskForSession(int64, int64, string, string, string, bool) error
    CreateC2Task(*db.C2Task) error
}

var toolNames = []string{"c2_exec", "c2_beacons", "c2_task", "c2_sessions"}
