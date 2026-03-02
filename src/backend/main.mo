import BlobStorageMixin "blob-storage/Mixin";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor Main {
  include BlobStorageMixin();

  // ── Types ────────────────────────────────────────────────────────────────

  type WeightEntry = {
    date : Text;
    weight : Float;
  };

  type UserProfile = {
    var currentLevel : Text;
    var streakCount : Nat;
    var lastCheckIn : ?Int;
    var badges : [Text];
    var totalWorkoutDays : Nat;
    var weightLogs : [WeightEntry];
    var hydrationLog : [(Text, Nat)];
  };

  // ── State ────────────────────────────────────────────────────────────────

  transient let profiles : Map.Map<Principal, UserProfile> = Map.empty();

  // ── Helpers ──────────────────────────────────────────────────────────────

  func getOrCreate(caller : Principal) : UserProfile {
    switch (profiles.get(caller)) {
      case (?p) { p };
      case null {
        let p : UserProfile = {
          var currentLevel = "Beginner";
          var streakCount = 0;
          var lastCheckIn = null;
          var badges = [];
          var totalWorkoutDays = 0;
          var weightLogs = [];
          var hydrationLog = [];
        };
        profiles.add(caller, p);
        p;
      };
    };
  };

  func todaySeconds(now : Int) : Int {
    now / 1_000_000_000 / 86400;
  };

  func hasBadge(badges : [Text], name : Text) : Bool {
    badges.find(func(b : Text) : Bool { b == name }) != null;
  };

  func addBadge(badges : [Text], name : Text) : [Text] {
    if (hasBadge(badges, name)) { badges } else {
      badges.concat([name]);
    };
  };

  func computeLevel(totalDays : Nat) : Text {
    if (totalDays >= 90) { "Elite" }
    else if (totalDays >= 30) { "Aesthetic" }
    else if (totalDays >= 7) { "Disciplined" }
    else { "Beginner" };
  };

  // ── Public API ───────────────────────────────────────────────────────────

  public query ({ caller }) func getUserProfile() : async {
    currentLevel : Text;
    streakCount : Nat;
    badges : [Text];
    totalWorkoutDays : Nat;
  } {
    let p = switch (profiles.get(caller)) {
      case (?p) { p };
      case null {
        return {
          currentLevel = "Beginner";
          streakCount = 0;
          badges = [];
          totalWorkoutDays = 0;
        };
      };
    };
    {
      currentLevel = p.currentLevel;
      streakCount = p.streakCount;
      badges = p.badges;
      totalWorkoutDays = p.totalWorkoutDays;
    };
  };

  public shared ({ caller }) func checkInWorkout() : async {
    streakCount : Nat;
    totalWorkoutDays : Nat;
    currentLevel : Text;
    badges : [Text];
  } {
    let p = getOrCreate(caller);
    let nowDay = todaySeconds(Time.now());

    switch (p.lastCheckIn) {
      case null {
        p.streakCount := 1;
        p.totalWorkoutDays := p.totalWorkoutDays + 1;
      };
      case (?last) {
        let lastDay = todaySeconds(last);
        if (lastDay == nowDay) {
          // Already checked in today
        } else if (lastDay == nowDay - 1) {
          p.streakCount := p.streakCount + 1;
          p.totalWorkoutDays := p.totalWorkoutDays + 1;
        } else {
          p.streakCount := 1;
          p.totalWorkoutDays := p.totalWorkoutDays + 1;
        };
      };
    };

    p.lastCheckIn := ?Time.now();

    if (p.streakCount >= 7) {
      p.badges := addBadge(p.badges, "7-Day Streak");
    };
    if (p.streakCount >= 30) {
      p.badges := addBadge(p.badges, "30-Day Consistency");
    };

    p.currentLevel := computeLevel(p.totalWorkoutDays);

    { streakCount = p.streakCount; totalWorkoutDays = p.totalWorkoutDays; currentLevel = p.currentLevel; badges = p.badges };
  };

  public shared ({ caller }) func logWeight(date : Text, weight : Float) : async () {
    let p = getOrCreate(caller);
    let entry : WeightEntry = { date; weight };
    let logs = p.weightLogs.concat([entry]);
    let len = logs.size();
    p.weightLogs := if (len > 90) {
      logs.sliceToArray(len - 90 : Int, len : Int);
    } else { logs };
  };

  public query ({ caller }) func getWeightLogs() : async [WeightEntry] {
    switch (profiles.get(caller)) {
      case (?p) { p.weightLogs };
      case null { [] };
    };
  };

  public shared ({ caller }) func awardAbsBadge() : async [Text] {
    let p = getOrCreate(caller);
    p.badges := addBadge(p.badges, "First Visible Abs");
    p.badges;
  };

  public shared ({ caller }) func logHydration(date : Text, glasses : Nat) : async () {
    let p = getOrCreate(caller);
    let found = p.hydrationLog.find(func(e : (Text, Nat)) : Bool { e.0 == date }) != null;
    let updated = p.hydrationLog.map(func(e2) : (Text, Nat) {
      if (e2.0 == date) { (date, glasses) } else { e2 }
    });
    p.hydrationLog := if (found) { updated } else {
      p.hydrationLog.concat([(date, glasses)]);
    };
  };

  public query ({ caller }) func getTodayHydration(date : Text) : async Nat {
    switch (profiles.get(caller)) {
      case null { 0 };
      case (?p) {
        switch (p.hydrationLog.find(func(e : (Text, Nat)) : Bool { e.0 == date })) {
          case null { 0 };
          case (?e) { e.1 };
        };
      };
    };
  };
}
