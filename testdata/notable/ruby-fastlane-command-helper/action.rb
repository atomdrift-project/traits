module Fastlane
  module Actions
    class LocalBuildAction < Action
      def self.run(params)
        Action.sh("printf '%s' #{params[:label]}")
        Fastlane::Action.sh('printf build')
        Fastlane::Actions.sh('printf done')
      end
    end
  end
end
